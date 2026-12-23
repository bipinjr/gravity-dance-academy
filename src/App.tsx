import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import Hero from './Hero';
import Gallery from './Gallery';
import Enrol from './Enrol';
import { Arrow, Pen, Roll, WaIcon } from './ui';
import { ADDRESS, BATCHES, DIRECTIONS, IMAGES, LANDMARK, MAP_EMBED, PHONE_DISPLAY, RATING, REVIEWS, SHEKAR_BIO, STYLES, TEAM, TEL, THEMES, TRIAL_MSG, waLink, type Age } from './data';

const NAV = [['Classes', '#classes'], ['Performances', '#performances'], ['Shekar Master', '#masters'], ['Visit', '#visit']];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white" onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}>
      <nav aria-label="Main" className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3">
          <img src={IMAGES.logo} alt="" width={48} height={48} className="size-12 rounded-full" />
          <span className="font-bold leading-[1.1] tracking-tight">Gravity<br />Dance Academy</span>
        </a>
        <ul className="hidden items-center gap-8 font-medium lg:flex">
          {NAV.map(([l, h]) => <li key={h}><a href={h} className="block py-2"><Roll text={l} /></a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#enrol" className="btn btn-gold !hidden !min-h-11 !px-5 !py-2 sm:!inline-flex">Book a trial class</a>
          <button type="button" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)} className="grid size-12 cursor-pointer place-items-center lg:hidden"><span className="plus" aria-hidden /></button>
        </div>
      </nav>
      <div id="menu" className="drawer lg:!hidden" data-open={open}>
        <div>
          <ul className="wrap pb-5 text-2xl font-semibold">
            {NAV.map(([l, h]) => <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-2.5">{l}</a></li>)}
          </ul>
        </div>
      </div>
    </header>
  );
}

function Classes({ pick }: { pick: (s: string) => void }) {
  const [age, setAge] = useState<Age>('Kids');
  const groups = Object.keys(BATCHES) as Age[];
  const b = BATCHES[age];
  const known = b.rows.every((r) => r.time);
  const ask = waLink(`Hello Gravity Dance Academy! Could you send me the ${age.toLowerCase()} batch timings?`);
  return (
    <section id="classes" className="wrap py-20 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <h2 className="h2">A class for every age.</h2>
        <div role="group" aria-label="Who is it for?" className="inline-flex rounded-full bg-floor p-1.5">
          {groups.map((k) => (
            <button key={k} type="button" aria-pressed={age === k} onClick={() => setAge(k)} className="relative min-h-11 cursor-pointer rounded-full px-5 font-semibold sm:px-6">
              {/* Selection hop */}
              {age === k && <motion.span layoutId="age" className="absolute inset-0 rounded-full bg-gold" transition={{ type: 'spring', stiffness: 420, damping: 26 }} />}
              <span className="relative">{k}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <motion.ul layout="size" className="border-b border-line">
          <AnimatePresence mode="popLayout" initial={false}>
            {STYLES.filter((s) => s.who.includes(age)).map((s) => (
              <motion.li key={s.name} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="border-t border-line">
                <a href="#enrol" onClick={() => pick(s.name)} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[1.1fr_1.3fr_auto]">
                  <span className="text-2xl font-semibold tracking-tight md:text-[1.75rem]"><span className="brk">{s.name}</span></span>
                  <span className="row-start-2 text-mute sm:row-start-auto">{s.line}</span>
                  <span className="relay-host text-xl"><span className="sr-only">Book a trial</span><Arrow /></span>
                </a>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <aside aria-label={`${age} batches`} className="self-start rounded-md bg-floor p-6">
          <h3 className="text-xl font-semibold">{age} batches</h3>
          {b.ages && <p className="mt-1 text-mute">Ages {b.ages}</p>}
          <ul className="mt-3 text-lg">
            {b.rows.map((r) => <li key={r.day} className="flex justify-between gap-4 py-1"><span>{r.day}</span>{r.time && <span className="text-mute">{r.time}</span>}</li>)}
          </ul>
          {!known && <p className="mt-5"><Pen href={ask}>Ask for timings on WhatsApp</Pen></p>}
        </aside>
      </div>
    </section>
  );
}

function Masters() {
  return (
    <section id="masters" className="pb-20 md:pb-28">
      <div className="wrap grid gap-10 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-16">
        <img src="/images/gravity/shekar-portrait.webp" width={440} height={544} loading="lazy" alt="Shekar Master in a brown jacket, seated at a desk" className="w-full rounded-md object-cover" />
        <div className="self-center">
          <h2 className="h2">Shekar Master</h2>
          <p className="mt-3 text-lg text-mute">Founder and choreographer</p>
          {SHEKAR_BIO && <p className="mt-5 max-w-[56ch] text-lg">{SHEKAR_BIO}</p>}
          <h3 className="mt-10 text-xl font-semibold">Rated {RATING} from {REVIEWS} Google reviews. What families say:</h3>
          <dl className="mt-5 grid gap-5">
            {THEMES.map((t) => (
              <div key={t.title}>
                <dt className="text-lg font-semibold">{t.title}</dt>
                <dd className="max-w-[54ch] text-lg text-mute">{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      {TEAM.length > 0 && (
        <ul className="wrap mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {TEAM.map((t) => (
            <li key={t.name}>
              <img src={t.img} alt={t.name} loading="lazy" className="aspect-[4/5] w-full rounded-md bg-line object-cover" />
              <p className="mt-3 text-lg font-semibold">{t.name}</p>
              <p className="text-mute">{t.role}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="wrap py-20 md:py-28">
      <h2 className="h2">Right behind the metro.</h2>
      <div className="mt-6 grid gap-7 md:grid-cols-[1fr_auto] md:items-end">
        <div className="max-w-[52ch] text-lg">
          <p className="font-semibold">{LANDMARK}</p>
          <p className="mt-1 text-mute">{ADDRESS.replace('D-Block', 'D\u2011Block')}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={DIRECTIONS} target="_blank" rel="noopener" className="btn btn-gold">Get directions<Arrow /></a>
          <a href={TEL} className="btn btn-line">Call {PHONE_DISPLAY}</a>
        </div>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-[1fr_1.6fr]">
        <figure>
          <img {...IMAGES.storefront} sizes="(min-width: 768px) 35vw, 92vw" loading="lazy" alt="Gravity dance studio signboard and entrance on 2nd Cross Road, Rajajinagar" className="aspect-[4/3] w-full rounded-md object-cover object-[50%_38%] md:aspect-auto md:h-[26rem]" />
          <figcaption className="mt-3">Look for this signboard</figcaption>
        </figure>
        <iframe title="Map showing Gravity Dance Academy, Rajajinagar" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[22rem] w-full rounded-md bg-floor md:h-[26rem]" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line pb-28 pt-12 md:pb-12">
      <div className="wrap grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex gap-4">
          <img src={IMAGES.logo} alt="" width={72} height={72} loading="lazy" className="size-18 rounded-full" />
          <p><span className="block font-semibold">Gravity Dance Academy</span><span className="text-mute">We give you wings to fly</span></p>
        </div>
        <p><span className="block font-semibold">Call or WhatsApp</span><a href={TEL} className="text-mute underline-offset-4 hover:underline">{PHONE_DISPLAY}</a></p>
        <p><span className="block font-semibold">Branches</span><span className="text-mute">Rajajinagar and Hebbal</span></p>
        <p className="text-sm text-mute md:col-span-3">Demo preview prepared by Bipin.</p>
      </div>
    </footer>
  );
}

const MobileBar = () => (
  <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-white px-4 pt-2.5 pb-[max(.625rem,env(safe-area-inset-bottom))] md:hidden">
    <a href={waLink(TRIAL_MSG)} target="_blank" rel="noopener" className="btn btn-gold flex-1 !px-3"><WaIcon className="size-5" />Book a trial class</a>
    <a href={TEL} className="btn btn-line !px-6">Call</a>
  </div>
);

export default function App() {
  const [style, setStyle] = useState('');
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Classes pick={setStyle} />
        <Gallery />
        <Masters />
        <Enrol style={style} setStyle={setStyle} />
        <Visit />
      </main>
      <Footer />
      <MobileBar />
    </MotionConfig>
  );
}
