'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/Navbar'


/* Inline icon set, quirky outline strokes, drawn here so we don't ship a UI lib */
function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const s = size
  const stroke = 'currentColor'
  const common = {
    width: s,
    height: s,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke,
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  switch (name) {
    case 'hinge':
      return (
        <svg {...common}>
          <path d="M3 12c4-5 14-5 18 0" />
          <circle cx="3" cy="12" r="1.6" />
          <circle cx="21" cy="12" r="1.6" />
          <path d="M8 9l-1 6M16 9l1 6" />
        </svg>
      )
    case 'feather':
      return (
        <svg {...common}>
          <path d="M20 4c-6 0-12 6-12 12v4h4c6 0 12-6 12-12V4z" />
          <path d="M4 20l8-8" />
          <path d="M14 8l-4 4" />
        </svg>
      )
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      )
    case 'smile':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8 14c1.5 2 6.5 2 8 0" />
          <circle cx="9" cy="10" r=".8" fill={stroke} />
          <circle cx="15" cy="10" r=".8" fill={stroke} />
        </svg>
      )
    case 'drop':
      return (
        <svg {...common}>
          <path d="M12 3l1 4 4 1-4 1-1 4-1-4-4-1 4-1z" />
          <path d="M5 19l3 2M19 19l-3 2M12 21v-3" />
        </svg>
      )
    case 'refresh':
      return (
        <svg {...common}>
          <path d="M3 12a9 9 0 0114-7l3 2" />
          <path d="M21 4v4h-4" />
          <path d="M21 12a9 9 0 01-14 7l-3-2" />
          <path d="M3 20v-4h4" />
        </svg>
      )
    case 'weight':
      return (
        <svg {...common}>
          <path d="M6 7h12l-1 12H7z" />
          <path d="M9 7a3 3 0 016 0" />
        </svg>
      )
    case 'badge':
      return (
        <svg {...common}>
          <circle cx="12" cy="10" r="6" />
          <path d="M9 14l-2 7 5-3 5 3-2-7" />
        </svg>
      )
    case 'ruler':
      return (
        <svg {...common}>
          <path d="M3 9l6-6 12 12-6 6z" />
          <path d="M7 9l2 2M10 6l2 2M13 9l2 2M16 6l2 2" />
        </svg>
      )
    case 'sun':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
        </svg>
      )
    case 'splash':
      return (
        <svg {...common}>
          <path d="M5 12c2 0 3-2 3-2s1 2 3 2 3-2 3-2 1 2 3 2 3-2 3-2" />
          <path d="M5 17c2 0 3-2 3-2s1 2 3 2 3-2 3-2 1 2 3 2 3-2 3-2" />
          <path d="M5 7c2 0 3-2 3-2s1 2 3 2 3-2 3-2 1 2 3 2 3-2 3-2" />
        </svg>
      )
    case 'truck':
      return (
        <svg {...common}>
          <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" />
          <circle cx="7" cy="18" r="1.6" />
          <circle cx="17" cy="18" r="1.6" />
        </svg>
      )
    case 'swap':
      return (
        <svg {...common}>
          <path d="M4 8h13l-3-3M20 16H7l3 3" />
        </svg>
      )
    case 'heart':
      return (
        <svg {...common}>
          <path d="M12 20s-7-4.4-9.3-8.4C1 8.4 2.7 5 6 5c2 0 3.2 1.2 4 2.4C10.8 6.2 12 5 14 5c3.3 0 5 3.4 3.3 6.6C19 15.6 12 20 12 20z" />
        </svg>
      )
    case 'star':
      return (
        <svg {...common}>
          <path d="M12 3l2.6 6.3 6.4.5-4.9 4.2 1.5 6.2L12 17l-5.6 3.4 1.5-6.2L3 9.8l6.4-.5z" />
        </svg>
      )
    case 'cart':
      return (
        <svg {...common}>
          <circle cx="9" cy="20" r="1.5" />
          <circle cx="17" cy="20" r="1.5" />
          <path d="M3 4h2l2.4 11.5a2 2 0 002 1.5h7.6a2 2 0 002-1.6L20 8H6" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...common}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )
    case 'instagram':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".8" fill={stroke} />
        </svg>
      )
    case 'whatsapp':
      return (
        <svg {...common}>
          <path d="M21 12a9 9 0 11-17.5-3L3 21l5.4-1.4A9 9 0 0021 12z" />
          <path d="M9 10c.5 2 1.8 3.7 4 4.5l1.6-1.3 2.6.9c.2 1.6-1.5 2.4-3 2.1A8 8 0 017 11c-.3-1.5.5-3.1 2-3l.9 2.5z" />
        </svg>
      )
    case 'mail':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      )
    default:
      return null
  }
}

/* Glasses silhouettes, one per frame shape, drawn so each collection circle reads
   as a real shape rather than a stock emoji. */
function Specs({ shape, color }: { shape: string; color: string }) {
  const common = {
    width: 54,
    height: 30,
    viewBox: '0 0 80 44',
    fill: 'none',
    stroke: color,
    strokeWidth: 4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  const bridge = <path d="M33 20c2-3 12-3 14 0" />
  const arms = (
    <>
      <path d="M6 18 0 14" />
      <path d="M74 18 80 14" />
    </>
  )
  switch (shape) {
    case 'round':
      return <svg {...common}><circle cx="19" cy="22" r="13" /><circle cx="61" cy="22" r="13" />{bridge}{arms}</svg>
    case 'oval':
      return <svg {...common}><ellipse cx="19" cy="22" rx="14" ry="11" /><ellipse cx="61" cy="22" rx="14" ry="11" />{bridge}{arms}</svg>
    case 'square':
      return <svg {...common}><rect x="6" y="11" width="26" height="22" rx="4" /><rect x="48" y="11" width="26" height="22" rx="4" />{bridge}{arms}</svg>
    case 'rectangle':
      return <svg {...common}><rect x="3" y="13" width="30" height="18" rx="4" /><rect x="47" y="13" width="30" height="18" rx="4" />{bridge}{arms}</svg>
    case 'panto':
      return <svg {...common}><path d="M6 16c0-3 26-3 26 0 0 12-4 18-13 18S6 28 6 16z" /><path d="M48 16c0-3 26-3 26 0 0 12-4 18-13 18s-13-6-13-18z" />{bridge}{arms}</svg>
    case 'wayfarer':
      return <svg {...common}><path d="M5 13h28l-3 18c-.5 3-21.5 3-22 0z" /><path d="M47 13h28l-3 18c-.5 3-21.5 3-22 0z" />{bridge}{arms}</svg>
    default:
      return null
  }
}

const stats = [
  { num: '4.9/5', lbl: 'Parent rated', color: 'var(--fp-red)' },
  { num: '7-Day', lbl: 'Easy returns', color: 'var(--fp-blue)' },
]

/* Adventure circles — each shape in a wordmark colour (kids pick their colour) */
const adventures = [
  { shape: 'round', label: 'Round', tag: 'Soft & friendly', color: '#E8392B' },
  { shape: 'oval', label: 'Oval', tag: 'Easy everyday', color: '#2D8FD5' },
  { shape: 'square', label: 'Square', tag: 'Bold & brave', color: '#8A4FC4' },
  { shape: 'rectangle', label: 'Rectangle', tag: 'Cool & classic', color: '#57B33B' },
  { shape: 'panto', label: 'Panto', tag: 'Playful retro', color: '#E5439A' },
  { shape: 'wayfarer', label: 'Wayfarer', tag: 'Bright & bold', color: '#F5871F' },
]

/* Smiles strip, real-kid photos with playful captions */
const smiles = [
  { src: '/assets/photos/portrait-tiny.png', cap: 'Aanya, age 5', sub: 'Round · Coral' },
  { src: '/assets/photos/kid-jumping-clean.png', cap: 'Vivaan, age 7', sub: 'Square · Cobalt' },
  { src: '/assets/photos/portrait-mid.png', cap: 'Meher, age 8', sub: 'Panto · Blush' },
  { src: '/assets/photos/duo-tiny.png', cap: 'The twins, age 6', sub: 'Oval · Sky' },
  { src: '/assets/photos/portrait-teen.png', cap: 'Kabir, age 11', sub: 'Wayfarer · Amber' },
  { src: '/assets/photos/kids-garden.png', cap: 'Garden gang', sub: 'Rectangle · Forest' },
]

const features = [
  { num: '01', title: 'Bends, never breaks', body: 'Spring-back temples flex past 90° and snap right back. Goodbye snapped arms and emergency optician runs.' },
  { num: '02', title: 'Practically weightless', body: 'Around 12 grams of TR-90 construction. So light, kids forget they have them on, which means they actually keep them on.' },
  { num: '03', title: 'Eyes well looked-after', body: 'UV-blocking lens compatibility plus polarised clip-ons for sunny days. Growing eyes, properly shielded.' },
  { num: '04', title: 'Fits little faces', body: 'Built from the ground up for child proportions. Soft-grip nose pads stay put through every cartwheel, scoot and slide.' },
]

const tests = [
  { ic: 'drop', title: 'The drop test', body: 'Two metres of concrete. Fifty drops in a row. No splinters.' },
  { ic: 'refresh', title: 'The bend test', body: '10,000 hinge cycles to 180°. Snaps right back, every time.' },
  { ic: 'splash', title: 'The everything-else test', body: 'Sand. Pool water. Pasta sauce. Backpack bottoms. All survived.' },
]

const testimonials = [
  {
    body: 'Third pair of glasses in a year, until these. Six months of football and they still look new. We are genuinely shocked.',
    name: 'Priya M.',
    meta: 'Mum of two, ages 7 and 9',
  },
  {
    body: 'He picked the orange ones himself and now he won\'t take them off. That is the real magic. He wants to wear them.',
    name: 'Daniel R.',
    meta: 'Dad, son age 5',
  },
  {
    body: 'They look like proper designer frames but shrug off everything my daughter does to them. Worth every rupee.',
    name: 'Aisha K.',
    meta: 'Mum, daughter age 8',
  },
]

export default function Home() {
  return (
    <div>
      {/* ============ NAV ============ */}
      <Navbar />

      {/* ============ HERO ============ */}
      <header className="fphx-hero">
        <div className="fphx-clouds" aria-hidden>
          <span className="fphx-cloud" style={{ width: 150, height: 50, top: '12%', left: '5%' }} />
          <span className="fphx-cloud" style={{ width: 104, height: 36, top: '6%', left: '46%', animationDelay: '-6s', animationDuration: '22s' }} />
          <span className="fphx-cloud" style={{ width: 92, height: 32, top: '16%', right: '4%', animationDelay: '-11s' }} />
        </div>
        <div className="container fphx-hero-grid">
          <div className="fphx-hero-copy">
            <span className="fphx-hand">for little adventurers</span>
            <h1>
              Glasses that <em>survive</em> being&nbsp;a kid.
            </h1>
            <p className="fphx-lede">
              From playgrounds to big adventures, Foal &amp; Pony frames are built to bend,
              not break — and comfy enough they actually want to wear them.
            </p>
            <ul className="fphx-feats">
              <li><span className="fphx-feat-ic" style={{ color: 'var(--fp-green)' }}><Icon name="shield" size={20} /></span>Strong</li>
              <li><span className="fphx-feat-ic" style={{ color: 'var(--fp-blue)' }}><Icon name="feather" size={20} /></span>Flexible</li>
              <li><span className="fphx-feat-ic" style={{ color: 'var(--fp-pink)' }}><Icon name="heart" size={20} /></span>Kid-approved</li>
            </ul>
            <div className="fphx-ctas">
              <Link href="/collections" className="btn btn-primary">Shop the collection</Link>
            </div>
            <p className="fphx-reassure">Free shipping across India</p>
          </div>

          <div className="fphx-hero-visual">
            <span className="fphx-circle" aria-hidden />
            <div className="fphx-photo-panel">
              <Image
                src="/assets/photos/duo-teen.png"
                alt="Two kids smiling in Foal & Pony glasses"
                fill
                priority
                sizes="(max-width: 980px) 80vw, 480px"
                className="fphx-hero-photo"
              />
            </div>
            <Image
              src="/images/logo/foal-jump.png"
              alt=""
              width={240}
              height={240}
              className="fphx-mascot fphx-mascot-foal"
              priority
            />
            <Image
              src="/images/logo/pony.png"
              alt=""
              width={260}
              height={260}
              className="fphx-mascot fphx-mascot-pony"
              priority
            />
          </div>
        </div>
      </header>

      {/* ============ TRUST STRIP ============ */}
      <section className="fphx-trust">
        <div className="fphx-trust-row">
          {stats.map((s, i) => (
            <div key={i} className="fphx-trust-item">
              <span className="fphx-trust-num" style={{ color: s.color }}>{s.num}</span>
              <span className="fphx-trust-lbl">{s.lbl}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CHOOSE YOUR ADVENTURE ============ */}
      <section className="fphx-adv section">
        <div className="container">
          <div className="fphx-adv-head">
            <span className="fphx-kicker">pick a shape, start an adventure</span>
            <h2>Choose your <span className="hl hl-yellow">adventure.</span></h2>
            <p>Six frame shapes, each with its own personality. Tap one to meet the colours.</p>
          </div>
          <div className="fphx-adv-grid">
            {adventures.map((a) => (
              <Link key={a.shape} href={`/collections#${a.shape}`} className="fphx-adv-card">
                <span className="fphx-adv-circle" style={{ ['--c' as string]: a.color }} />
                <span className="fphx-adv-label">{a.label}</span>
                <span className="fphx-adv-tag">{a.tag}</span>
              </Link>
            ))}
          </div>
          <div className="fphx-adv-cta">
            <Link href="/collections" className="btn btn-ghost">
              Explore all collections
            </Link>
          </div>
        </div>
      </section>

      {/* ============ PLAY BREAK ============ */}
      <section className="section" id="play-cta">
        <div className="container">
          <div className="play-card">
            <div className="play-blob play-blob-1" aria-hidden />
            <div className="play-blob play-blob-2" aria-hidden />
            <div className="play-blob play-blob-3" aria-hidden />
            <div className="play-card-text">
              <span className="eyebrow">Pssst, over here!</span>
              <h2>
                Glasses on? <em>Game on.</em>
              </h2>
              <p>
                Take a play break with Brick Breaker, 25 levels of bright, bouncy,
                brick-smashing fun. No sign-up. Just play.
              </p>
              <div className="hero-ctas">
                <Link href="/games" className="btn btn-primary">
                  Play &amp; win
                </Link>
              </div>
            </div>
            <div className="play-card-art">
              <div className="bb-preview" aria-hidden>
                <div className="bb-bricks">
                  <div className="bb-row"><i style={{ background: '#FF8C00' }} /><i style={{ background: '#FF8C00' }} /><i style={{ background: '#FF8C00' }} /><i style={{ background: '#FF8C00' }} /><i style={{ background: '#FF8C00' }} /></div>
                  <div className="bb-row"><i style={{ background: '#4CAF50' }} /><i style={{ background: '#4CAF50' }} /><i style={{ background: '#4CAF50' }} /><i style={{ background: '#4CAF50' }} /><i style={{ background: '#4CAF50' }} /></div>
                  <div className="bb-row"><i style={{ background: '#1E88E5' }} /><i style={{ background: '#1E88E5' }} /><i style={{ background: '#1E88E5' }} /><i style={{ background: '#1E88E5' }} /><i style={{ background: '#1E88E5' }} /></div>
                </div>
                <span className="bb-ball" />
                <span className="bb-paddle" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MEET THE MASCOTS ============ */}
      <section className="section fphx-mascots">
        <div className="container">
          <div className="fphx-smiles-head">
            <span className="fphx-kicker">say hello!</span>
            <h2>Meet <span className="hl hl-blue">Foal &amp; Pony.</span></h2>
          </div>
          <div className="fphx-cast">
            <div className="fphx-cast-card">
              <div className="fphx-cast-imgwrap" style={{ background: 'var(--fp-orange)' }}>
                <Image src="/images/logo/foal-jump.png" alt="Foal the mascot" width={240} height={240} className="fphx-cast-img" />
              </div>
              <h3>Foal</h3>
              <span className="fphx-cast-role">the brave one</span>
              <p>First down the slide, last to quit. Foal&apos;s frames bounce back from every tumble, scrape and faceplant.</p>
            </div>
            <div className="fphx-cast-card">
              <div className="fphx-cast-imgwrap" style={{ background: 'var(--fp-blue)' }}>
                <Image src="/images/logo/pony.png" alt="Pony the mascot" width={260} height={260} className="fphx-cast-img" />
              </div>
              <h3>Pony</h3>
              <span className="fphx-cast-role">the dreamer</span>
              <p>Head in the clouds, glasses on tight. So light and comfy, Pony forgets they&apos;re even on.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURE SPOTLIGHT ============ */}
      <section className="section" id="why">
        <div className="container">
          <div className="s-head">
            <div>
              <span className="eyebrow">Why parents love us.</span>
              <h2>
                Built different,<br /> because <em>kids are.</em>
              </h2>
            </div>
            <p>
              We obsessed over every gram, hinge, colour and comfort so you get one thing:
              frames that keep up, and stay on, all day long.
            </p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feat">
                <span className="feat-num">{f.num}</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TORTURE TEST ============ */}
      <section className="torture">
        <div className="container torture-grid">
          <div>
            <span className="eyebrow">Built for real kids.</span>
            <h2>
              We test them the way <em>your kid will.</em>
            </h2>
            <p className="lede">
              Every Foal &amp; Pony frame goes through our torture lab. Dropped, bent,
              frozen, sat on, and re-tested. Before it ever gets near a playground.
            </p>
            <div className="test-list">
              {tests.map((t, i) => (
                <div key={i} className="test-row">
                  <span className="test-ic"><Icon name={t.ic} /></span>
                  <div>
                    <strong>{t.title}</strong>
                    <span>{t.body}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="torture-visual-wrapper" style={{ position: 'relative' }}>
            <div className="torture-visual torture-reel" aria-label="Durability test motion reel">
              <Image
                src="/assets/photos/flexible-hinge.png"
                alt="A close-up demonstration of our flexible, bendable temple arm showing extreme hinge durability"
                fill
                sizes="(max-width: 1100px) 90vw, 540px"
                className="torture-reel-photo"
              />
              <div className="reel-scrim" aria-hidden />
              <div className="reel-frame reel-frame-a">
                <span>Drop test</span>
                <strong>50x Concrete</strong>
              </div>
              <div className="reel-frame reel-frame-b">
                <span>Flex test</span>
                <strong>10k hinge cycles</strong>
              </div>
              <div className="reel-frame reel-frame-c">
                <span>Weight</span>
                <strong>12g TR-90</strong>
              </div>
              <div className="reel-controls" aria-hidden>
                <span className="reel-play">▶</span>
                <span className="reel-track"><i style={{ width: '45%' }} /></span>
                <span className="reel-time">00:08</span>
              </div>
            </div>
            <div className="torture-stamp" style={{ zIndex: 10 }}>
              <span className="big">93%</span>
              <span className="sm">survive the first year break-free</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATHERLIGHT, 12 g weight ============ */}
      <section className="section fit" id="weight">
        <div className="container">
          <div className="fit-card">
            <div className="fit-text">
              <span className="eyebrow">Barely there.</span>
              <h2>
                Just <em>12 grams</em> on their nose.
              </h2>
              <p>
                Around 12 grams of flexible TR-90, so light your kid forgets they&apos;re
                wearing them, which means they actually keep them on, all day long.
              </p>
              <Link href="/collections" className="btn btn-primary">
                See the collection
              </Link>
            </div>
            <div className="fit-img">
              <Image
                src="/assets/photos/scale-12g.png"
                alt="Foal & Pony ultra-light child frames on a scale showing 12 grams"
                fill
                sizes="(max-width: 1100px) 90vw, 540px"
                style={{ objectFit: 'cover' }}
              />
              <div className="fit-chip">
                <span className="lbl">FRAME WEIGHT</span>
                <span className="val">12 grams</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SMILES BEHIND EVERY FRAME ============ */}
      <section className="fphx-smiles section">
        <div className="container">
          <div className="fphx-smiles-head">
            <span className="fphx-kicker">real kids, real adventures</span>
            <h2>Smiles behind <span className="hl hl-pink">every frame.</span></h2>
          </div>
          <div className="fphx-smiles-track">
            {smiles.map((s, i) => (
              <figure key={i} className="fphx-smile">
                <div className="fphx-smile-img">
                  <Image src={s.src} alt={s.cap} fill sizes="(max-width: 720px) 60vw, 240px" style={{ objectFit: 'cover' }} />
                </div>
                <figcaption>
                  <strong>{s.cap}</strong>
                  <span>{s.sub}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SOCIAL PROOF ============ */}
      <section className="section proof">
        <div className="container">
          <div className="s-head">
            <span className="eyebrow">Loved by the toughest critics.</span>
            <h2>
              Parent reviewed. <em>Kid-tested.</em>
            </h2>
            <p>
              Real reviews from families across India. Glasses survive school, sport,
              cousin weddings and everything else childhood throws at them.
            </p>
          </div>
          <div className="testi-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testi">
                <div className="testi-stars">★★★★★</div>
                <div className="testi-body">&ldquo;{t.body}&rdquo;</div>
                <div className="testi-who">
                  <span className="testi-avatar">{t.name.charAt(0)}</span>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-meta">{t.meta}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PARTNER BANNER ============ */}
      <section className="section" id="partner-cta">
        <div className="container">
          <div className="schools-card">
            <div>
              <span className="eyebrow">Let&apos;s work together.</span>
              <h2>
                Let&apos;s build something <em>together.</em>
              </h2>
              <p>
                Bulk pricing. Priority support. Large-volume orders handled end to end,
                with frames built to survive real childhoods.
              </p>
              <div className="schools-ctas">
                <Link href="/partner" className="btn btn-primary">
                  Partner with us
                </Link>
              </div>
            </div>
            <div className="schools-mini">
              <div className="schools-mini-row">
                <strong>Built to outlast budgets</strong>
                <span>Lower replacement rates and volume-friendly pricing keep costs predictable, year after year.</span>
              </div>
              <div className="schools-mini-row">
                <strong>Standards &amp; compliance</strong>
                <span>Impact-tested, UV-rated and certified to children&apos;s safety standards. Documentation included.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="finale">
        <div className="container">
          <Image
            src="/images/logo/foal-jump.png"
            alt=""
            width={180}
            height={180}
            className="finale-mascot"
          />
          <span className="eyebrow">Ready when they are.</span>
          <h2>
            Give their adventures <em>clearer vision.</em>
          </h2>
          <p>
            Durable, beautiful frames your kid will love and you won&apos;t dread replacing.
            Free shipping across India and easy returns, no fuss.
          </p>
          <div className="hero-ctas">
            <Link href="/collections" className="btn btn-primary">
              See the collection
            </Link>
          </div>
          <div className="finale-note">
            <Icon name="badge" size={16} /> Free shipping across India · easy returns
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Image src="/assets/foalandpony_wordmark.png" alt="Foal & Pony" width={180} height={48} />
              <p>
                Premium eyewear for little adventurers. Fun, durable, made with love by
                Stallion Eyewear. Little eyes, big adventures.
              </p>
              <div className="footer-social">
                <a
                  href="https://www.instagram.com/foalandpony.eyewear?igsh=bmNsdXJxOHU0dDRq"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Icon name="instagram" size={18} />
                </a>
                <a href="https://wa.me/919324337504" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <Icon name="whatsapp" size={18} />
                </a>
                <a href="mailto:hello@foalandpony.com" aria-label="Email">
                  <Icon name="mail" size={18} />
                </a>
              </div>
            </div>
            <div className="footer-col">
              <h4>Explore</h4>
              <ul>
                <li><Link href="/collections">Collections</Link></li>
                <li><Link href="/blog">Blog</Link></li>
                <li><Link href="/games">Games</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Help</h4>
              <ul>
                <li><Link href="/policies/care">Care guide</Link></li>
                <li><Link href="/policies/shipping">Shipping &amp; returns</Link></li>
                <li><Link href="/partner">Partner with us</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#why">Why Foal &amp; Pony</a></li>
                <li><Link href="/partner">Partner with us</Link></li>
                <li><Link href="/about">Our story</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Foal &amp; Pony. All rights reserved.</span>
            <span>
              A brand by <strong>Stallion Eyewear</strong> · BUILT BY{' '}
              <a href="https://garihc.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--orange-warm)', fontWeight: 700 }}>GARIHC</a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
