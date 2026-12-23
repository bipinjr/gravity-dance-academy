import type { ReactNode } from 'react';

const arrow = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 12h16M13 5l7 7-7 7" /></svg>;

/** Arrow relay */
export const Arrow = () => <span className="relay" aria-hidden>{arrow}{arrow}</span>;

/** Letter roll. Screen readers get the whole word. */
export const Roll = ({ text }: { text: string }) => (
  <>
    <span className="sr-only">{text}</span>
    <span className="roll" aria-hidden>{[...text].map((c, i) => <span key={i} style={{ ['--i' as string]: i }}>{c}</span>)}</span>
  </>
);

/** Pen underline link */
export const Pen = ({ href, children }: { href: string; children: ReactNode }) => {
  const out = href.startsWith('http');
  return (
    <a href={href} className="pen" {...(out ? { target: '_blank', rel: 'noopener' } : {})}>
      {children}
      <svg viewBox="0 0 200 8" preserveAspectRatio="none" aria-hidden><path pathLength={1} d="M2 5C40 1 70 7 104 4s62-2 94 0" /></svg>
    </a>
  );
};

export function WaIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2C18.1 1.3 15.2.1 12 .1 5.5.1.1 5.4.1 12c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.6c1.7.9 3.7 1.4 5.7 1.4 6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.3z" />
    </svg>
  );
}
