import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CONTACT, FACTS, GREEN_VELO, HERO, MENU, NAV, PARTIES, ROOMS, ROOM_INFO, STATEMENT } from './content'
import { ScrollTrigger, gsap, getLenis, initLenis, destroyLenis, prefersReducedMotion } from './lib/motion'

const go = (hash: string) => {
  const el = document.querySelector(hash) as HTMLElement | null
  if (!el) return
  const lenis = getLenis()
  if (lenis) lenis.scrollTo(el, { offset: -72, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

/* ───────────────────────── Banner + Nav ───────────────────────── */

function ConceptBanner() {
  const b = <span className="font-medium text-copper-light">morphhr</span>
  return (
    <div className="fixed inset-x-0 top-0 z-50 flex h-8 items-center justify-center bg-ink px-4 text-center text-[11px] text-sand-light/85 sm:text-xs">
      <p className="hidden sm:block">Koncepcja przygotowana przez {b} — to nie jest oficjalna strona Zajazdu Pod Jesionami.</p>
      <p className="sm:hidden">Koncepcja {b} · nie jest to oficjalna strona</p>
    </div>
  )
}

function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight - 120)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const light = !solid && !open
  const tone = light ? 'text-sand-light' : 'text-ink'
  return (
    <>
      <header className={`fixed inset-x-0 top-8 z-40 transition-colors duration-700 ease-soft ${solid && !open ? 'border-b border-sand-line bg-sand/90 backdrop-blur-md' : ''}`}>
        <div className="wrap grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-20">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-panel"
            className={`flex h-11 items-center gap-3 justify-self-start text-[12px] font-semibold uppercase tracking-[0.2em] ${tone}`}
          >
            <span className="relative block h-3 w-6">
              <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-500 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-500 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
            <span className="hidden sm:inline">{open ? 'Zamknij' : 'Menu'}</span>
          </button>
          <a href="#top" onClick={(e) => (e.preventDefault(), setOpen(false), go('#top'))} className={`text-center leading-none ${tone}`}>
            <span className="block font-display text-[20px] md:text-[24px]">Pod Jesionami</span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.35em] opacity-80">Zajazd · Nisko</span>
          </a>
          <a href={CONTACT.tel} className={`justify-self-end ${light ? 'pill-light' : 'pill-ink'} !px-4 md:!px-6`}>
            <span className="hidden md:inline">{CONTACT.phone}</span>
            <span className="md:hidden">Zadzwoń</span>
          </a>
        </div>
      </header>
      {open && (
        <nav id="menu-panel" className="fixed inset-0 z-30 flex flex-col justify-center bg-sand pt-24" aria-label="Menu">
          <ul className="wrap">
            {NAV.map((l, i) => (
              <li key={l.href} className="border-b border-sand-line">
                <a href={l.href} onClick={(e) => (e.preventDefault(), setOpen(false), setTimeout(() => go(l.href), 50))} className="flex items-baseline gap-6 py-4 text-ink">
                  <span className="text-xs text-copper">0{i + 1}</span>
                  <span className="display text-[40px] md:text-[68px]">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return
      gsap.fromTo('[data-hero-img]', { scale: 1.12 }, { scale: 1, duration: 2.6, ease: 'power3.out' })
      gsap.fromTo(
        '[data-l]',
        { autoAlpha: 0, yPercent: 30, filter: 'blur(14px)' },
        { autoAlpha: 1, yPercent: 0, filter: 'blur(0px)', duration: 1.3, ease: 'power3.out', stagger: 0.06, delay: 0.4 },
      )
      gsap.from('[data-fade]', { autoAlpha: 0, y: 14, duration: 1.2, ease: 'power3.out', stagger: 0.15, delay: 1.4 })
      gsap.to('[data-hero-img]', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="top" className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink text-sand-light">
      <img data-hero-img src={HERO.image} alt="Zajazd Pod Jesionami" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/20 to-ink/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_50%_48%,rgba(59,42,34,0.45),transparent_70%)]" />
      <div className="relative flex h-full flex-col items-center justify-center px-4 text-center">
        <p data-fade className="mb-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-sand-light md:text-[13px]">
          {HERO.eyebrow}
        </p>
        <h1 className="display text-sand-light drop-shadow-[0_6px_40px_rgba(0,0,0,0.3)]" aria-label="Zajazd Pod Jesionami">
          {HERO.lines.map((line, li) => (
            <span key={li} aria-hidden="true" className={`block whitespace-nowrap ${li === 0 ? 'text-[9vw] md:text-[5vw]' : 'text-[14vw] md:text-[10.5vw]'}`}>
              {line.split('').map((ch, i) => (
                <span key={i} data-l className="inline-block">
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </h1>
      </div>
      <div className="absolute inset-x-0 bottom-10 flex flex-wrap items-center justify-center gap-3 px-4">
        <button data-fade type="button" onClick={() => go('#przyjecia')} className="pill-light shadow-lg">
          <span className="h-1.5 w-1.5 rounded-full bg-copper" />
          {HERO.cta}
        </button>
        <button data-fade type="button" onClick={() => go('#noclegi')} className="pill border border-sand-light/50 text-sand-light hover:bg-sand-light/10">
          Nocleg
        </button>
      </div>
    </section>
  )
}

/* ───────────────────────── Statement ───────────────────────── */

function Statement() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('[data-w]')
      if (prefersReducedMotion()) return
      gsap.fromTo(words, { opacity: 0.12 }, { opacity: 1, stagger: 0.25, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 60%', scrub: true } })
      gsap.fromTo('[data-orb]', { scale: 0, rotate: -40 }, { scale: 1, rotate: 0, stagger: 0.3, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'center 55%', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="o-nas" className="py-28 md:py-40">
      <div className="wrap text-center">
        <p className="eyebrow mb-8">Restauracja i noclegi w Nisku</p>
        <h2 className="display mx-auto max-w-[18ch] text-[10vw] leading-[1.04] md:text-[6.4vw] lg:text-[84px]">
          {STATEMENT.map((line, li) => (
            <span key={li} className="block">
              {line.map((w, wi) =>
                typeof w === 'string' ? (
                  <span key={wi} data-w className="inline-block px-[0.12em]">
                    {w}
                  </span>
                ) : (
                  <span key={wi} data-w className="inline-block px-[0.08em] align-[-0.08em]">
                    <img data-orb src={w.img} alt={w.alt} className="inline-block h-[0.82em] w-[0.82em] rounded-full object-cover" />
                  </span>
                ),
              )}
            </span>
          ))}
        </h2>
        <span className="mx-auto mt-12 grid h-12 w-12 place-items-center rounded-full border border-copper/60 text-copper" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M12 21V9M12 9c-3 0-6-2-6-5 3 0 6 2 6 5Zm0 0c3 0 6-2 6-5-3 0-6 2-6 5Zm0 4c-2.5 0-5-1.5-5-4 2.5 0 5 1.5 5 4Zm0 0c2.5 0 5-1.5 5-4-2.5 0-5 1.5-5 4Z" />
          </svg>
        </span>
      </div>
    </section>
  )
}

/* ───────────────────────── Facts ───────────────────────── */

function Facts() {
  return (
    <section className="pb-28 md:pb-36">
      <div className="wrap">
        <div className="mb-14 h-px bg-sand-line" />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr_0.9fr] lg:gap-14">
          <div data-rv>
            <p className="eyebrow mb-6">{FACTS.eyebrow}</p>
            <h2 className="display text-[56px] md:text-[76px]">
              {FACTS.title.map((t) => (
                <span key={t} className="block">
                  {t}
                </span>
              ))}
            </h2>
          </div>
          <div data-rv>
            <p className="text-[15px] leading-[1.75] text-ink-soft">{FACTS.text}</p>
            <dl className="mt-8 border-t border-sand-line">
              {FACTS.rows.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 border-b border-sand-line py-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em]">{k}</dt>
                  <dd className="text-right text-[12px] font-semibold uppercase tracking-[0.12em] text-copper">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-rv className="overflow-hidden rounded-xl">
            <img src={FACTS.image} alt="Sala przygotowana na przyjęcie" loading="lazy" className="h-full max-h-[520px] w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Parties ───────────────────────── */

function Parties() {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <section id="przyjecia" className="bg-sand-light py-28 md:py-36">
      <div className="wrap">
        <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
          <div data-rv>
            <p className="eyebrow mb-6">Przyjęcia okolicznościowe</p>
            <h2 className="display text-[48px] md:text-[76px]">
              Wasze święto,
              <br />
              nasza kuchnia
            </h2>
          </div>
          <p data-rv className="max-w-[44ch] text-ink-soft md:justify-self-end">
            Pełne menu w cenie za osobę — bez szukania po plikach PDF. Wybierz okazję, sprawdź, co podajemy, i zapytaj o wolny termin.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {PARTIES.map((p) => {
            const isOpen = open === p.id
            return (
              <article key={p.id} data-rv className="flex flex-col overflow-hidden rounded-xl border border-sand-line bg-sand">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-soft hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="display text-[32px]">{p.name}</h3>
                    <p className="text-right">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">od</span>
                      <span className="font-display text-[26px] text-copper">{p.price} zł</span>
                    </p>
                  </div>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">za osobę · ceny 2025</p>
                  <p className="mt-4 text-[14px] text-ink-soft">{p.lead}</p>
                  <div className={`grid transition-[grid-template-rows] duration-700 ease-soft ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <ul className="mt-4 space-y-2 border-t border-sand-line pt-4 text-[13px] text-ink-soft">
                        {p.menu.map((m) => (
                          <li key={m} className="flex gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-copper" />
                            {m}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 text-[12px] italic text-ink-muted">{p.note}</p>
                    </div>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    <button type="button" onClick={() => setOpen(isOpen ? null : p.id)} aria-expanded={isOpen} className="pill-line !min-h-[40px] !px-4 !text-[12px]">
                      {isOpen ? 'Zwiń menu' : 'Zobacz menu'}
                    </button>
                    <a href={CONTACT.tel} className="pill-ink !min-h-[40px] !px-4 !text-[12px]">
                      Zapytaj o termin
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Restaurant menu ───────────────────────── */

function Menu() {
  const [tab, setTab] = useState(MENU[0].id)
  const list = useRef<HTMLUListElement>(null)
  const current = MENU.find((m) => m.id === tab)!
  useLayoutEffect(() => {
    if (!list.current || prefersReducedMotion()) return
    gsap.fromTo(list.current.children, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05 })
  }, [tab])
  return (
    <section id="menu" className="py-28 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20">
        <div>
          <p data-rv className="eyebrow mb-6">
            Restauracja
          </p>
          <h2 data-rv className="display text-[52px] md:text-[76px]">
            Karta dań
          </h2>
          <p data-rv className="mt-6 max-w-[40ch] text-ink-soft">
            Domowa kuchnia i dziczyzna od szefa. Całe menu na jednej stronie — wygodnie także na telefonie.
          </p>
          <div data-rv className="mt-10 hidden overflow-hidden rounded-xl lg:block">
            <img src="img/stol.jpg" alt="Stół wiejski z wędlinami" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
        <div data-rv>
          <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" role="tablist" aria-label="Kategorie menu">
            <div className="flex w-max gap-2 pb-2">
              {MENU.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === m.id}
                  onClick={() => setTab(m.id)}
                  className={`pill !min-h-[40px] !px-4 !text-[12px] ${tab === m.id ? 'bg-ink text-sand-light' : 'border border-ink/20 text-ink hover:bg-ink/5'}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          <ul ref={list} className="mt-6 border-t border-ink/15" role="tabpanel" aria-label={current.label}>
            {current.dishes.map((d) => (
              <li key={d.name} className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-5">
                <div>
                  <p className="font-display text-[20px] leading-snug md:text-[24px]">{d.name}</p>
                  {d.detail && <p className="mt-1 text-[13px] text-ink-muted">{d.detail}</p>}
                </div>
                <p className="shrink-0 font-display text-[22px] text-copper md:text-[26px]">{d.price} zł</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[12px] text-ink-muted">Wybrane pozycje i ceny z obecnej karty restauracji — do aktualizacji przed publikacją.</p>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Rooms ───────────────────────── */

function Rooms() {
  return (
    <section id="noclegi" className="bg-sand-light py-28 md:py-36">
      <div className="wrap">
        <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
          <div data-rv>
            <p className="eyebrow mb-6">Noclegi</p>
            <h2 className="display text-[52px] md:text-[76px]">Pokoje</h2>
          </div>
          <p data-rv className="max-w-[44ch] text-ink-soft md:justify-self-end">
            25 miejsc w pokojach 1- i 2-osobowych z możliwością dostawki ({ROOM_INFO.extraBed} zł / os.). Rezerwacja online w kilka kliknięć.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {ROOMS.map((r) => (
            <article key={r.name} data-rv className="group overflow-hidden rounded-xl border border-sand-line bg-sand">
              <div className="aspect-[3/2] overflow-hidden">
                <img src={r.image} alt={r.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-105" />
              </div>
              <div className="flex items-end justify-between gap-4 p-6 md:p-8">
                <div>
                  <h3 className="display text-[30px] md:text-[36px]">{r.name}</h3>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">{r.count} pokoi</p>
                </div>
                <p className="text-right">
                  <span className="font-display text-[34px] text-copper md:text-[40px]">{r.price} zł</span>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-ink-muted">za pokój / doba</span>
                </p>
              </div>
            </article>
          ))}
        </div>
        <div data-rv className="mt-10 flex flex-col gap-6 border-t border-ink/15 pt-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[12px] font-semibold uppercase tracking-[0.16em]">
            {ROOM_INFO.includes.map((i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-copper" />
                {i}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <a href={CONTACT.bookingUrl} target="_blank" rel="noreferrer" className="pill-ink">
              Zarezerwuj online
            </a>
            <a href={CONTACT.tel} className="pill-line">
              Zadzwoń · {CONTACT.phone}
            </a>
          </div>
        </div>
        <p className="mt-4 text-[12px] text-ink-muted">Rezerwacja online działa na obecnym systemie zajazdu — bez zmiany oprogramowania.</p>
      </div>
    </section>
  )
}

/* ───────────────────────── Green Velo ───────────────────────── */

function GreenVelo() {
  return (
    <section className="relative overflow-hidden bg-ink text-sand-light">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[320px]">
          <img src={GREEN_VELO.image} alt="Zadaszony taras zajazdu" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div data-rv className="px-5 py-20 md:px-16 md:py-28">
          <p className="eyebrow mb-6 !text-copper-light">{GREEN_VELO.eyebrow}</p>
          <h2 className="display text-[44px] md:text-[64px]">{GREEN_VELO.title}</h2>
          <p className="mt-6 max-w-[46ch] text-sand-light/80">{GREEN_VELO.text}</p>
          <a href={CONTACT.tel} className="pill-light mt-10">
            Zarezerwuj nocleg
          </a>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Contact / footer ───────────────────────── */

function Contact() {
  return (
    <footer id="kontakt" className="py-24 md:py-32">
      <div className="wrap">
        <p data-rv className="eyebrow mb-6">
          Kontakt
        </p>
        <h2 data-rv className="display text-[44px] md:text-[80px]">
          Do zobaczenia
          <br />
          Pod Jesionami
        </h2>
        <div data-rv className="mt-14 grid gap-8 border-t border-ink/15 pt-10 md:grid-cols-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">Adres</p>
            <p className="mt-2 font-display text-[22px]">{CONTACT.address}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">Telefon</p>
            <a href={CONTACT.tel} className="mt-2 block font-display text-[22px] hover:text-copper">
              {CONTACT.phone}
            </a>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">E-mail</p>
            <a href={`mailto:${CONTACT.email}`} className="mt-2 block break-all font-display text-[22px] hover:text-copper">
              {CONTACT.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ───────────────────────── App ───────────────────────── */

export default function App() {
  useEffect(() => {
    initLenis()
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return
      ScrollTrigger.batch('[data-rv]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.1 }),
      })
    })
    return () => (ctx.revert(), destroyLenis())
  }, [])
  return (
    <>
      <ConceptBanner />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Facts />
        <Parties />
        <Menu />
        <Rooms />
        <GreenVelo />
      </main>
      <Contact />
    </>
  )
}
