import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { assets, details, navigation, phases } from './data/fragrance'
import './styles.css'

const Brand = () => <span className="brand">naiit <em>fragrance</em></span>
const Arrow = () => <span aria-hidden="true">↗</span>

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => { const update = () => setScrolled(window.scrollY > 24); window.addEventListener('scroll', update, { passive: true }); return () => window.removeEventListener('scroll', update) }, [])
  return <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
    <a className="brand-link" href="#top" aria-label="naiit fragrance — home"><Brand /></a>
    <nav className="desktop-nav" aria-label="Primary navigation">{navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
    <a className="discover-link" href="#product">Discover <Arrow /></a>
    <button className="menu-button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}><i /><i /><span>{open ? 'Close' : 'Menu'}</span></button>
    <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <nav aria-label="Mobile navigation">{navigation.map(([label, href], index) => <a key={href} href={href} onClick={() => setOpen(false)}><small>0{index + 1}</small>{label}</a>)}</nav>
      <a href="#product" onClick={() => setOpen(false)} className="button button--gold">Discover the fragrance</a>
    </div>
  </header>
}

function Preloader() {
  const [visible, setVisible] = useState(() => !localStorage.getItem('naiit-loaded'))
  useEffect(() => { if (!visible) return; const id = setTimeout(() => { localStorage.setItem('naiit-loaded', 'true'); setVisible(false) }, 700); return () => window.clearTimeout(id) }, [visible])
  return visible ? <div className="preloader" aria-label="Loading naiit fragrance"><Brand /><span /></div> : null
}

function Hero() { return <section id="top" className="hero">
  <img src={assets.city} alt="naiit fragrance bottle against a rain-lit night skyline" fetchPriority="high" />
  <div className="hero-shade" /><div className="grain" />
  <div className="hero-content">
    <p className="eyebrow">Extrait de Parfum · 100 ml</p><h1>LEAVE A NIGHT<br />BEHIND.</h1>
    <p className="hero-copy">A fragrance made for the hours<br className="desktop-only" /> that are never forgotten.</p>
    <div className="button-row"><a className="button button--gold" href="#fragrance">Discover the fragrance <Arrow /></a><a className="button button--outline" href="#story">Explore the story</a></div>
  </div><p className="hero-scroll">Scroll to enter <span /></p>
</section> }

function Intro() { return <section id="story" className="intro section"><p className="marquee">MADE FOR THE NIGHT · MADE FOR THE NIGHT ·</p><div className="intro-content"><p className="eyebrow">From city to scent</p><h2>THE NIGHT<br />HAS A SIGNATURE.</h2><p>Between the last light and the first memory, a composition takes form: dark glass, bright edges, a presence that remains.</p></div></section> }

function ProductFocus() { return <section id="fragrance" className="product-focus section"><div className="focus-image"><img src={assets.bottle} alt="The black and gold naiit fragrance bottle" loading="lazy" /><div className="focus-light" /></div><div className="focus-copy"><p className="eyebrow">The signature</p><h2>DESIGNED TO<br />BE REMEMBERED.</h2><p>Sharp geometry. Heavy glass. A signature in black and gold.</p><a href="#details" className="text-link">Explore the details <Arrow /></a></div></section> }

function SignatureDetails() { return <section id="details" className="details section"><header className="section-head"><p className="eyebrow">A closer look</p><h2>BUILT WITH<br />INTENTION.</h2></header>{details.map(([title, text, image], i) => <article className={`detail detail--${i % 2 ? 'reverse' : 'normal'}`} key={title}><div className="detail-image"><img src={image} alt="naiit fragrance detail" loading="lazy" /></div><div className="detail-copy"><span>0{i + 1}</span><h3>{title}</h3><p>{text.split('\n').map(line => <>{line}<br /></>)}</p></div></article>)}</section> }

function Journey() { return <section id="experience" className="journey section"><header className="section-head"><p className="eyebrow">The composition</p><h2>THE SCENT<br />AFTER SUNSET.</h2></header><div className="phases">{phases.map(([n, title, notes, statement, image]) => <article className="phase" key={title}><div className="phase-image"><img src={assets[image]} alt="Atmosphere of the fragrance" loading="lazy" /></div><div className="phase-copy"><small>Phase {n}</small><h3>{title}</h3><ul>{notes.map(note => <li key={note}>{note}</li>)}</ul><strong>{statement}</strong></div></article>)}</div></section> }

function Packaging() { return <section className="packaging section"><div className="packaging-copy"><p className="eyebrow">The ritual</p><h2>THE EXPERIENCE BEGINS<br />BEFORE THE FIRST SPRAY.</h2><p>Designed in black. Finished in gold.<br />Made to be remembered.</p></div><div className="packaging-image"><img src={assets.packaging} alt="naiit fragrance presentation box and unboxing ritual" loading="lazy" /><div className="message-card">LEAVE A NIGHT BEHIND.</div></div></section> }

function Lifestyle() { return <section className="lifestyle section"><img src={assets.city} alt="Rainy city lights after sunset" loading="lazy" /><div className="lifestyle-shade" /><div className="lifestyle-copy"><p className="eyebrow">An after-hours state of mind</p><h2>FOR THOSE WHO<br />DO NOT NEED TO BE SEEN<br />TO BE REMEMBERED.</h2></div></section> }

function Product() { return <section id="product" className="product section"><div className="product-image"><img src={assets.bottle} alt="naiit fragrance extrait de parfum, 100 millilitres" loading="lazy" /></div><div className="product-copy"><p className="eyebrow">The fragrance</p><h2><Brand /></h2><p className="product-type">Extrait de Parfum · Unisex · 100 ml</p><p>A dark, modern composition built around bright spices, refined oud and warm amber. Created for the hours after sunset.</p><dl><div><dt>Top notes</dt><dd>Bergamot · Pink Pepper · Cardamom</dd></div><div><dt>Heart notes</dt><dd>Oud · Geranium · Lavender</dd></div><div><dt>Base notes</dt><dd>Amber · Vanilla · Patchouli</dd></div><div><dt>Concentration</dt><dd>Extrait de Parfum</dd></div></dl><button className="button button--disabled" disabled>Availability to be announced</button></div></section> }

function Footer() { const year = new Date().getFullYear(); return <><section className="final-cta section"><img src={assets.bottle} alt="" loading="lazy" /><div><p className="eyebrow">naiit fragrance</p><h2>LEAVE A NIGHT<br />BEHIND.</h2><a href="#product" className="button button--gold">Enter the night <Arrow /></a></div></section><footer id="contact"><a href="#top"><Brand /></a><div className="footer-links"><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a><a href="mailto:hello@example.com">Contact</a><a href="#product">Shipping</a><a href="/privacy">Privacy</a><a href="/imprint">Imprint</a></div><p>© {year} naiit fragrance</p><small>Legal content and contact details to be completed before launch.</small></footer></> }

function LegalPage({ title }: { title: 'Privacy' | 'Imprint' }) { return <main className="legal"><a href="/" className="brand-link"><Brand /></a><p className="eyebrow">Legal placeholder</p><h1>{title}</h1><p>This page is a structured placeholder. Final legal information, responsible entity details, contact information and policy text must be supplied and reviewed before naiit fragrance launches.</p><a href="/" className="button button--outline">Return to naiit fragrance</a></main> }

function App() { const legal = window.location.pathname === '/privacy' ? 'Privacy' : window.location.pathname === '/imprint' ? 'Imprint' : null; return legal ? <LegalPage title={legal} /> : <><Preloader /><Header /><main><Hero /><Intro /><ProductFocus /><SignatureDetails /><Journey /><Packaging /><Lifestyle /><Product /></main><Footer /></> }
createRoot(document.getElementById('root')!).render(<App />)
