import Link from "next/link";
import type { ReactNode } from "react";

// "How to judge an agency, including us" block for service pages.
// Each point: what to ask on a call, the red flag, and Ecomm Wizards' own answer,
// so a buyer can check our claims on the call instead of taking them on trust.
// Server component; styles are scoped with the asc- prefix.

export type ScorecardPoint = {
  point: string;
  ask: string;
  redFlag: string;
  ours: ReactNode;
};

type Props = {
  id: string;
  label: string;
  heading: string;
  intro: ReactNode;
  points: ScorecardPoint[];
  children?: ReactNode;
  ctaText: string;
  ctaHref: string;
  ariaLabel: string;
};

export default function AgencyScorecard({ id, label, heading, intro, points, children, ctaText, ctaHref, ariaLabel }: Props) {
  return (
    <section id={id} className="asc" aria-label={ariaLabel}>
      <div className="asc-inner">
        <p className="asc-label">{label}</p>
        <h2 className="asc-h2">{heading}</h2>
        <div className="asc-intro">{intro}</div>

        <ol className="asc-grid">
          {points.map((p, i) => (
            <li key={p.point} className="asc-card">
              <p className="asc-card-title">
                <span className="asc-num">{i + 1}</span>
                {p.point}
              </p>
              <dl className="asc-dl">
                <dt>Ask</dt>
                <dd>{p.ask}</dd>
                <dt>Red flag</dt>
                <dd>{p.redFlag}</dd>
                <dt className="asc-ours">Our answer</dt>
                <dd>{p.ours}</dd>
              </dl>
            </li>
          ))}
        </ol>

        {children}

        <div className="asc-cta-row">
          <Link href={ctaHref} className="asc-cta">{ctaText}</Link>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .asc { background:#FBF7ED; padding:64px 20px; font-family:'Poppins',sans-serif; scroll-margin-top:100px; }
        .asc-inner { max-width:1100px; margin:0 auto; }
        .asc-label { font-size:14px; font-weight:600; letter-spacing:.08em; text-transform:uppercase; color:#334155; margin:0 0 10px; }
        .asc-h2 { font-size:clamp(28px,3.5vw,40px); font-weight:700; line-height:1.2; color:#000; margin:0 0 16px; max-width:820px; }
        .asc-intro { font-size:17px; line-height:1.65; color:#334155; max-width:820px; margin:0 0 32px; }
        .asc-intro p { margin:0 0 12px; }
        .asc-grid { list-style:none; padding:0; margin:0; display:grid; grid-template-columns:repeat(2,1fr); gap:16px; }
        .asc-card { background:#fff; border:1px solid rgba(0,0,0,.08); border-radius:16px; padding:22px 22px 18px; }
        .asc-card-title { display:flex; align-items:center; gap:12px; font-size:18px; font-weight:600; color:#000; margin:0 0 14px; line-height:1.3; }
        .asc-num { flex:0 0 32px; height:32px; border-radius:999px; background:#000; color:#fff; font-size:14px; display:inline-flex; align-items:center; justify-content:center; }
        .asc-dl { margin:0; font-size:15px; line-height:1.6; color:#334155; }
        .asc-dl dt { font-weight:600; color:#000; font-size:13px; text-transform:uppercase; letter-spacing:.05em; margin-top:10px; }
        .asc-dl dt:first-child { margin-top:0; }
        .asc-dl dd { margin:2px 0 0; }
        .asc-dl .asc-ours { color:#1f7a2e; }
        .asc-sub { margin:44px 0 0; }
        .asc-sub h3 { font-size:clamp(22px,2.6vw,28px); font-weight:700; color:#000; margin:0 0 12px; line-height:1.25; }
        .asc-sub p { font-size:16px; line-height:1.65; color:#334155; margin:0 0 12px; max-width:820px; }
        .asc-sub ul { margin:0 0 12px; padding-left:22px; font-size:16px; line-height:1.7; color:#334155; }
        .asc-sub a, .asc-intro a, .asc-dl a { color:#000; text-decoration:underline; text-underline-offset:3px; }
        .asc-table-wrap { overflow-x:auto; }
        .asc-table { width:100%; border-collapse:collapse; background:#fff; border-radius:12px; overflow:hidden; font-size:15px; line-height:1.5; }
        .asc-table th, .asc-table td { text-align:left; padding:12px 16px; border-bottom:1px solid rgba(0,0,0,.08); vertical-align:top; color:#334155; }
        .asc-table th { background:#000; color:#fff; font-weight:600; }
        .asc-table td:first-child { font-weight:600; color:#000; }
        .asc-two { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
        .asc-box { background:#fff; border:1px solid rgba(0,0,0,.08); border-radius:16px; padding:22px; }
        .asc-box h4 { font-size:18px; font-weight:600; color:#000; margin:0 0 10px; }
        .asc-box ul { margin:0; }
        .asc-cta-row { margin-top:36px; }
        .asc-cta { display:inline-flex; align-items:center; justify-content:center; min-height:48px; padding:14px 28px; border-radius:999px; background:#000; color:#fff !important; font-weight:600; text-decoration:none !important; }
        @media (max-width:768px){ .asc-grid, .asc-two { grid-template-columns:1fr; } .asc { padding:48px 16px; } }
      ` }} />
    </section>
  );
}
