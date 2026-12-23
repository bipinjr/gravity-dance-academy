import { motion } from 'motion/react';
import { IMAGES, LANDMARK, RATING, REVIEWS, TEL, TRIAL_MSG, waLink } from './data';
import { Arrow, WaIcon } from './ui';

const WORDS = 'Dance classes that build confidence on stage.'.split(' ');
// Free fall, one small bounce, rest. Words land slightly out of step, like dancers do.
const LAND = [0, 0.1, 0.24, 0.16, 0.34, 0.5, 0.58];
const FALL = 0.75;
const settled = LAND[LAND.length - 1] + FALL * 0.62;

export default function Hero() {
  return (
    <section id="top" className="wrap pt-10 md:pt-12">
      <h1 aria-label={WORDS.join(' ')} className="max-w-[21ch] text-[clamp(2.9rem,1.4rem+5.4vw,5.75rem)] font-bold leading-[.95] tracking-[-.045em]">
        {WORDS.map((w, i) => (
          <span key={i} aria-hidden>
            <motion.span
              className="inline-block"
              initial={{ y: '-1.6em', opacity: 0 }}
              animate={{ y: ['-1.6em', '0em', '-0.13em', '0em'], opacity: [0, 1, 1, 1] }}
              transition={{ duration: FALL, delay: LAND[i], times: [0, 0.62, 0.8, 1], ease: ['easeIn', 'easeOut', 'easeIn'] }}
            >
              {w}
            </motion.span>{' '}
          </span>
        ))}
      </h1>

      {/* The stage gives a little when the headline lands on it. */}
      <motion.div className="mt-5 md:mt-7" initial={{ y: 0 }} animate={{ y: [0, 9, 0] }} transition={{ delay: settled, duration: 0.55, times: [0, 0.25, 1], ease: ['easeOut', 'easeInOut'] }}>
        <img
          {...IMAGES.stageShow}
          sizes="(min-width: 1280px) 1216px, 100vw"
          width={1179} height={650}
          alt="Gravity students performing on a big stage under orange spotlights at Lulu Mall"
          className="aspect-[4/3] w-full rounded-md object-cover object-[48%_70%] sm:aspect-[16/9] md:aspect-[2.6/1] md:object-[50%_88%]"
          fetchPriority="high"
        />
      </motion.div>

      <div className="mt-7 grid gap-7 md:mt-9 md:grid-cols-[1fr_auto] md:items-start">
        <div className="max-w-[46ch] text-lg leading-relaxed text-mute md:text-xl">
          <p>For kids, teens and adults in Rajajinagar. {LANDMARK}.</p>
          <p className="mt-1"><strong className="font-semibold text-ink">{RATING} on Google</strong> from {REVIEWS} reviews.</p>
        </div>
        {/* phones have the same two buttons in the bottom bar */}
        <div className="hidden gap-3 md:flex">
          <a href={waLink(TRIAL_MSG)} target="_blank" rel="noopener" className="btn btn-gold"><WaIcon className="size-5" />Book a trial class<Arrow /></a>
          <a href={TEL} className="btn btn-line">Call now</a>
        </div>
      </div>
    </section>
  );
}
