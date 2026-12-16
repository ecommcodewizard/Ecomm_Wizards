import { SeverityNumber, type Logger } from '@opentelemetry/api-logs'
import { BatchLogRecordProcessor, LoggerProvider } from '@opentelemetry/sdk-logs'
import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http'
import { resourceFromAttributes } from '@opentelemetry/resources'

// Dedicated logger for PostHog Logs. Only lines emitted through postHogLog() are exported;
// the app's existing console/other logging is untouched and is NOT sent to PostHog.
// Server-only (Node.js runtime). Never import this from client components.

const SERVICE_NAME = 'ecomm-wizards'

let provider: LoggerProvider | null = null
let logger: Logger | null = null
let initialised = false

function getLogger(): Logger | null {
  if (initialised) return logger
  initialised = true

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim()
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim().replace(/\/+$/, '')
  if (!token || !host) {
    if (process.env.NODE_ENV !== 'production') {
      const missing = !token ? 'NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN' : 'NEXT_PUBLIC_POSTHOG_HOST'
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      )
    }
    return null
  }

  try {
    // The logger comes from the provider we construct, not the global logs API.
    provider = new LoggerProvider({
      resource: resourceFromAttributes({ 'service.name': SERVICE_NAME }),
      processors: [
        new BatchLogRecordProcessor({
          exporter: new OTLPLogExporter({
            url: `${host}/i/v1/logs`,
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }),
        }),
      ],
    })
    logger = provider.getLogger(SERVICE_NAME)

    // Flush whatever is still buffered when the process winds down, with a bounded wait.
    process.once('beforeExit', () => {
      void flushPostHogLogs()
    })
  } catch {
    // Log export must never break the app
    provider = null
    logger = null
  }
  return logger
}

type Level = 'info' | 'warn' | 'error'

const SEVERITY: Record<Level, SeverityNumber> = {
  info: SeverityNumber.INFO,
  warn: SeverityNumber.WARN,
  error: SeverityNumber.ERROR,
}

// Fire-and-forget: queues the record and returns immediately; the batch processor sends it in the background.
export function postHogLog(
  level: Level,
  body: string,
  attributes: Record<string, string | number | boolean> = {},
): void {
  try {
    getLogger()?.emit({
      body,
      severityNumber: SEVERITY[level],
      severityText: level.toUpperCase(),
      attributes,
    })
  } catch {
    // Log export must never break the app
  }
}

// Bounded, error-safe flush.
export async function flushPostHogLogs(timeoutMs = 3000): Promise<void> {
  if (!provider) return
  try {
    await Promise.race([
      provider.forceFlush(),
      new Promise<void>((resolve) => setTimeout(resolve, timeoutMs).unref?.()),
    ])
  } catch {
    // ignore
  }
}
