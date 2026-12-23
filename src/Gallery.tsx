import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { PHOTOS, VIDEOS } from './data';

const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Gallery() {
  const [open, setOpen] = useState(0);
  const [ring, setRing] = useState(false);
  const box = useRef<HTMLDialogElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(x, { stiffness: 500, damping: 38 }), ry = useSpring(y, { stiffness: 500, damping: 38 });

  const step = (d: number) => setOpen((o) => (o + d + PHOTOS.length) % PHOTOS.length);
  const show = (i: number) => { setOpen(i); setRing(false); box.current?.showModal(); };

  useEffect(() => {
    const off = () => setRing(false);
    window.addEventListener('scroll', off, { passive: true });
    return () => window.removeEventListener('scroll', off);
  }, []);

  // Lift and tilt: the photo leans toward the pointer.
  const lean = (e: PointerEvent<HTMLButtonElement>) => {
    if (!fine()) return;
    x.set(e.clientX); y.set(e.clientY);
    if (!ring) { rx.jump(e.clientX); ry.jump(e.clientY); setRing(true); }
    if (calm()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    (e.currentTarget.firstElementChild as HTMLElement).style.transform = `perspective(900px) translateY(-6px) rotateX(${-py * 5}deg) rotateY(${px * 6}deg)`;
  };
  const rest = (e: PointerEvent<HTMLButtonElement>) => {
    setRing(false);
    (e.currentTarget.firstElementChild as HTMLElement).style.transform = '';
  };

  return (
    <section id="performances" className="wrap py-20 md:py-28">
      <h2 className="h2">The stage is where they grow.</h2>
      <p className="mt-4 max-w-[50ch] text-lg text-mute">Malls, functions, big stages and TV shows. Every student gets a chance to perform.</p>

      {VIDEOS.length > 0 && (
        <ul className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2">
          {VIDEOS.map((v) => (
            <li key={v.src}>
              <video src={v.src} poster={v.poster} preload="none" controls playsInline className="aspect-video w-full rounded-md bg-floor object-cover" />
              <p className="mt-3">{v.caption}</p>
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-10 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {PHOTOS.map((p, i) => (
          <li key={p.caption}>
            <button type="button" onClick={() => show(i)} onPointerMove={lean} onPointerLeave={rest} className="block w-full cursor-pointer text-left" aria-label={`Open photo: ${p.caption}`}>
              <img {...p.img} sizes="(min-width: 1024px) 390px, (min-width: 640px) 46vw, 92vw" alt={p.alt} loading="lazy" style={{ objectPosition: p.pos }} className="tilt aspect-[4/3] w-full rounded-md bg-floor object-cover" />
              <span className="mt-3 block">{p.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {ring && (
          <motion.span key="ring" aria-hidden className="ring-cursor" style={{ x: rx, y: ry }} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 28 }}>Open</motion.span>
        )}
      </AnimatePresence>

      <dialog
        ref={box} className="box" aria-label="Photo viewer"
        onClick={(e) => { if (e.target === box.current) box.current?.close(); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
      >
        <img src={PHOTOS[open].img.src} alt={PHOTOS[open].alt} className="mx-auto max-h-[76svh] w-auto max-w-full rounded-md" />
        <div className="mt-4 flex items-center justify-between gap-4 text-white">
          <p aria-live="polite">{PHOTOS[open].caption}</p>
          <div className="flex shrink-0 gap-1">
            <button type="button" onClick={() => step(-1)} className="grid size-12 cursor-pointer place-items-center" aria-label="Previous photo"><Chevron flip /></button>
            <button type="button" onClick={() => step(1)} className="grid size-12 cursor-pointer place-items-center" aria-label="Next photo"><Chevron /></button>
            <button type="button" onClick={() => box.current?.close()} className="grid size-12 cursor-pointer place-items-center" aria-label="Close photo"><span className="plus is-cross" aria-hidden /></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}

const Chevron = ({ flip = false }: { flip?: boolean }) => (
  <svg viewBox="0 0 24 24" className={`size-6 ${flip ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
);
