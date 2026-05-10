import { useState, useEffect } from 'react'
import { Menu, X, ChevronRight } from 'lucide-react'

const navLinks = [
  { label: 'সেবাসমূহ', href: '#services' },
  { label: 'কিভাবে কাজ করি', href: '#process' },
  { label: 'পোর্টফোলিও', href: '#portfolio' },
  { label: 'ট্রেনিং', href: '#training' },
  { label: 'যোগাযোগ', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (e, href) => {
    e.preventDefault()
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '0 5%',
        height: scrolled ? '62px' : '76px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(5,11,24,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,200,255,0.1)' : 'none',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.4)' : 'none',
        transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
      }}>
        {/* Logo */}
        <a href="#hero" onClick={e => handleNav(e, '#hero')} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src="/logo.png" alt="Ashran IT Solutions" style={{ height: '44px', width: 'auto' }} />
        </a>

        {/* Desktop Links */}
        <ul style={{ display: 'flex', alignItems: 'center', gap: '4px', listStyle: 'none' }}
            className="desktop-nav">
          {navLinks.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={e => handleNav(e, l.href)}
                style={{
                  display: 'block', padding: '8px 16px', borderRadius: '10px',
                  fontSize: '0.9rem', fontWeight: 500, color: 'var(--clr-text-dim)',
                  transition: 'all 0.3s', fontFamily: 'var(--font-primary)',
                }}
                onMouseEnter={e => { e.target.style.color='var(--clr-primary)'; e.target.style.background='rgba(0,200,255,0.06)'; }}
                onMouseLeave={e => { e.target.style.color='var(--clr-text-dim)'; e.target.style.background='transparent'; }}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href="#contact" onClick={e => handleNav(e, '#contact')}
          className="btn-primary desktop-nav"
          style={{ padding: '10px 24px', fontSize: '0.88rem' }}>
          ফ্রি কনসালটেশন <ChevronRight size={16} />
        </a>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} style={{ color: 'var(--clr-text)', display: 'none' }} className="hamburger-btn">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Nav */}
      {open && (
        <div style={{
          position: 'fixed', top: '62px', left: 0, right: 0,
          background: 'rgba(5,11,24,0.98)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0,200,255,0.1)',
          padding: '20px 5% 30px', zIndex: 999,
        }}>
          {navLinks.map(l => (
            <a key={l.href} href={l.href} onClick={e => handleNav(e, l.href)}
              style={{
                display: 'block', padding: '14px 0',
                borderBottom: '1px solid rgba(0,200,255,0.06)',
                fontSize: '1.05rem', fontWeight: 500,
                color: 'var(--clr-text)',
              }}>
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={e => handleNav(e, '#contact')}
            className="btn-primary" style={{ marginTop: '20px', justifyContent: 'center' }}>
            ফ্রি কনসালটেশন নিন
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
        .hamburger-btn { display: none; }
      `}</style>
    </>
  )
}
