import { useState, type FormEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { STYLES, waLink } from './data';
import { WaIcon } from './ui';

const BATCH_OPTS = ['Morning', 'Evening', 'Weekend'] as const;
type F = { student: string; age: string; parent: string; phone: string; batch: string; note: string };
type All = F & { style: string };
const empty: F = { student: '', age: '', parent: '', phone: '', batch: '', note: '' };

export function validate(f: All) {
  const e: Partial<Record<keyof All, string>> = {};
  const age = Number(f.age);
  if (!f.student.trim()) e.student = 'Please enter the student’s name.';
  if (!f.age || !Number.isInteger(age) || age < 3 || age > 80) e.age = 'Please enter an age between 3 and 80.';
  if (age < 18 && !f.parent.trim()) e.parent = 'Parent name is needed for students under 18.';
  if (!/^(\+?91)?[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'Please enter a valid 10-digit mobile number.';
  if (!f.style) e.style = 'Please pick a dance style.';
  if (!f.batch) e.batch = 'Please pick a batch.';
  return e;
}

export function buildMessage(f: All) {
  const lines = [
    `Student: ${f.student.trim()}`,
    `Age: ${f.age}`,
    f.parent.trim() && `Parent: ${f.parent.trim()}`,
    `Phone: ${f.phone.trim()}`,
    `Dance style: ${f.style}`,
    `Preferred batch: ${f.batch}`,
    f.note.trim() && `Note: ${f.note.trim()}`,
  ].filter(Boolean);
  return `Hello Gravity Dance Academy! I would like to book a trial class.\n\n${lines.join('\n')}`;
}

const Trace = ({ children }: { children: ReactNode }) => (
  <div className="trace">{children}<svg aria-hidden><rect pathLength={1} /></svg></div>
);

export default function Enrol({ style, setStyle }: { style: string; setStyle: (s: string) => void }) {
  const [form, setF] = useState<F>(empty);
  const f: All = { ...form, style };
  const [errs, setErrs] = useState<ReturnType<typeof validate>>({});
  const [sent, setSent] = useState(false);
  const touch = (k: keyof All) => { setErrs((e) => ({ ...e, [k]: undefined })); setSent(false); };
  const set = (k: keyof F) => (e: { target: { value: string } }) => { setF({ ...form, [k]: e.target.value }); touch(k); };
  const minor = f.age !== '' && Number(f.age) < 18;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = validate(f);
    setErrs(v);
    const first = (['student', 'age', 'parent', 'phone', 'style', 'batch'] as const).find((k) => v[k]);
    if (first) return document.getElementById(`f-${first}`)?.focus();
    window.open(waLink(buildMessage(f)), '_blank', 'noopener');
    setSent(true);
  };

  const err = (k: keyof All) => errs[k] && <p id={`e-${k}`} role="alert" className="mt-1.5 text-[.95rem] text-error">{errs[k]}</p>;
  const a11y = (k: keyof All) => ({ id: `f-${k}`, 'aria-invalid': !!errs[k], 'aria-describedby': errs[k] ? `e-${k}` : undefined });
  const input = (k: keyof F, text: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`f-${k}`} className="mb-1.5 block font-semibold">{text}</label>
      <Trace><input {...a11y(k)} value={f[k]} onChange={set(k)} className="field" {...props} /></Trace>
      {err(k)}
    </div>
  );

  return (
    <section id="enrol" className="bg-floor py-20 md:py-28">
      <div className="wrap grid gap-10 md:grid-cols-[1fr_1.25fr] md:gap-16">
        <div>
          <h2 className="h2">Book a trial class.</h2>
          <p className="mt-4 max-w-[38ch] text-lg text-mute">Fill this in and we’ll open WhatsApp with your details ready. Press send there, and we’ll reply with a batch and time that suits you.</p>
        </div>

        <form onSubmit={submit} noValidate className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-[1fr_7rem]">
            {input('student', 'Student name', { autoComplete: 'off' })}
            {input('age', 'Age', { inputMode: 'numeric', type: 'number', min: 3, max: 80 })}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {input('parent', minor ? 'Parent name' : 'Parent name, if under 18', { autoComplete: 'name' })}
            {input('phone', 'Phone or WhatsApp', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}
          </div>
          <div>
            <label htmlFor="f-style" className="mb-1.5 block font-semibold">Dance style</label>
            <Trace>
              <select {...a11y('style')} value={style} onChange={(e) => { setStyle(e.target.value); touch('style'); }} className="field">
                <option value="" disabled>Choose a style</option>
                {STYLES.map((s) => <option key={s.name}>{s.name}</option>)}
                <option>Not sure yet</option>
              </select>
              <svg viewBox="0 0 24 24" className="!inset-auto !right-3 !top-1/2 !size-5 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 9l6 6 6-6" /></svg>
            </Trace>
            {err('style')}
          </div>
          <fieldset aria-describedby={errs.batch ? 'e-batch' : undefined}>
            <legend className="mb-1.5 font-semibold">Preferred batch</legend>
            <div className="grid grid-cols-3 rounded-[10px] border-[1.5px] border-[#86929b] bg-white p-1">
              {BATCH_OPTS.map((b, i) => (
                <label key={b} className="relative cursor-pointer rounded-md text-center font-semibold has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-gold-ink">
                  <input type="radio" name="batch" value={b} checked={f.batch === b} onChange={set('batch')} id={i === 0 ? 'f-batch' : undefined} className="sr-only" />
                  {f.batch === b && <motion.span layoutId="batch" className="absolute inset-0 rounded-md bg-gold" transition={{ type: 'spring', stiffness: 420, damping: 26 }} />}
                  <span className="relative block py-2.5">{b}</span>
                </label>
              ))}
            </div>
            {err('batch')}
          </fieldset>
          <div>
            <label htmlFor="f-note" className="mb-1.5 block font-semibold">Anything we should know? <span className="font-normal text-mute">(optional)</span></label>
            <Trace><textarea id="f-note" rows={3} value={f.note} onChange={set('note')} className="field resize-none" /></Trace>
          </div>

          {/* Button that becomes "opened": we can't see whether the message was sent, so it doesn't claim that. */}
          <div>
            <button type="submit" className="btn btn-gold w-full cursor-pointer text-lg sm:w-auto sm:min-w-[17rem]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={sent ? 'done' : 'send'} className="flex items-center gap-2.5" initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -28, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 30 }}>
                  {sent ? (
                    <><svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden><motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.15, duration: 0.35 }} /></svg>WhatsApp opened</>
                  ) : (
                    <><WaIcon className="size-5" />Send on WhatsApp</>
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
            <p role="status" className="mt-3 min-h-6 text-mute">{sent && 'Press send in WhatsApp, and we’ll reply soon.'}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
