import type { Instrumentation } from 'next'

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { getPostHogServer } = await import('./lib/posthog-server')
    getPostHogServer()

    // PostHog Logs: emit and move on — never wait on delivery before the app serves.
    const { postHogLog } = await import('./lib/posthog-logger')
    postHogLog('info', 'server_started', { node_env: process.env.NODE_ENV ?? 'unknown' })
  }
}

// Next.js calls this when a Server Component, Route Handler, or Server Action throws.
export const onRequestError: Instrumentation.onRequestError = async (err, request) => {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return

  try {
    const { getPostHogServer } = await import('./lib/posthog-server')
    const posthog = getPostHogServer()
    if (!posthog) return

    // Link the error to the browser's PostHog identity when the cookie is present
    let distinctId: string | undefined
    const cookieHeader = request.headers.cookie
    const cookies = Array.isArray(cookieHeader) ? cookieHeader.join(';') : cookieHeader
    const match = cookies?.match(/ph_phc_.*?_posthog=([^;]+)/)
    if (match) {
      try {
        distinctId = JSON.parse(decodeURIComponent(match[1])).distinct_id
      } catch {
        // ignore malformed cookie
      }
    }

    await posthog.captureExceptionImmediate(err, {
      distinctId,
      properties: {
        request_path: request.path,
        request_method: request.method,
      },
    })
  } catch {
    // Error reporting must never break the app
  }
}
