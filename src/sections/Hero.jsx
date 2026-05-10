import { useEffect, useRef } from 'react'
import { ChevronRight, Play, Zap, ShoppingCart, TrendingUp } from 'lucide-react'

/* ── Isometric E-Commerce Illustration ── */
function EcomIllustration() {
  return (
    <svg viewBox="0 0 520 480" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxWidth: '560px', filter: 'drop-shadow(0 20px 60px rgba(0,200,255,0.2))' }}>

      {/* Animated glow behind */}
      <defs>
        <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0057FF" stopOpacity="0.2"/>
          <stop offset="100%" stopColor="#0057FF" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="topFace" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00C8FF"/>
          <stop offset="100%" stopColor="#0057FF"/>
        </linearGradient>
        <linearGradient id="leftFace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0041CC"/>
          <stop offset="100%" stopColor="#002080"/>
        </linearGradient>
        <linearGradient id="rightFace" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0050E6"/>
          <stop offset="100%" stopColor="#002D99"/>
        </linearGradient>
        <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050B18"/>
          <stop offset="100%" stopColor="#0A1628"/>
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Background circle */}
      <circle cx="260" cy="240" r="200" fill="url(#bgGlow)"/>

      {/* ── Isometric Computer/Store Platform ── */}
      {/* Base Platform */}
      <g transform="translate(80, 180)">
        {/* Left face */}
        <polygon points="0,80 180,170 180,220 0,130" fill="url(#leftFace)" opacity="0.9"/>
        {/* Right face */}
        <polygon points="180,170 360,80 360,130 180,220" fill="url(#rightFace)" opacity="0.9"/>
        {/* Top face */}
        <polygon points="0,80 180,0 360,80 180,170" fill="url(#topFace)" opacity="0.95"/>

        {/* Grid on top */}
        <g opacity="0.3">
          <line x1="60" y1="107" x2="240" y2="107" stroke="#fff" strokeWidth="0.5"/>
          <line x1="120" y1="134" x2="300" y2="134" stroke="#fff" strokeWidth="0.5"/>
          <line x1="90" y1="55" x2="270" y2="135" stroke="#fff" strokeWidth="0.5"/>
          <line x1="150" y1="25" x2="330" y2="105" stroke="#fff" strokeWidth="0.5"/>
        </g>
      </g>

      {/* ── Monitor / Store Screen ── */}
      <g transform="translate(155, 60)">
        {/* Screen body isometric */}
        <polygon points="0,60 110,0 220,60 220,180 110,240 0,180" fill="url(#screenGrad)" stroke="rgba(0,200,255,0.4)" strokeWidth="1.5"/>

        {/* Screen content */}
        <g transform="translate(35, 40)">
          {/* Cart icon */}
          <circle cx="75" cy="60" r="30" fill="rgba(0,200,255,0.1)" stroke="rgba(0,200,255,0.4)" strokeWidth="1"/>
          <text x="75" y="67" textAnchor="middle" fontSize="22" fill="#00C8FF">🛒</text>

          {/* Stats bars */}
          <rect x="20" y="105" width="12" height="35" rx="2" fill="#00C8FF" opacity="0.6"/>
          <rect x="38" y="90" width="12" height="50" rx="2" fill="#00C8FF" opacity="0.8"/>
          <rect x="56" y="80" width="12" height="60" rx="2" fill="#00C8FF"/>
          <rect x="74" y="95" width="12" height="45" rx="2" fill="#00C8FF" opacity="0.7"/>
          <rect x="92" y="70" width="12" height="70" rx="2" fill="#00FF88"/>
          <rect x="110" y="85" width="12" height="55" rx="2" fill="#00C8FF" opacity="0.9"/>

          {/* Label */}
          <text x="75" y="160" textAnchor="middle" fontSize="9" fill="#6B8BAE">বিক্রয় বিশ্লেষণ</text>
        </g>

        {/* Screen shine */}
        <polygon points="0,60 110,0 220,60 110,120" fill="rgba(255,255,255,0.03)"/>
      </g>

      {/* ── Floating Cards ── */}
      {/* Automation Card */}
      <g transform="translate(30, 120)">
        <rect width="100" height="56" rx="10" fill="rgba(10,22,40,0.9)" stroke="rgba(0,200,255,0.3)" strokeWidth="1"/>
        <circle cx="20" cy="20" r="10" fill="rgba(0,200,255,0.15)"/>
        <text x="20" y="25" textAnchor="middle" fontSize="12" fill="#00C8FF">⚡</text>
        <rect x="38" y="12" width="50" height="5" rx="2" fill="rgba(0,200,255,0.4)"/>
        <rect x="38" y="22" width="34" height="4" rx="2" fill="rgba(107,139,174,0.3)"/>
        <text x="14" y="46" fontSize="8" fill="#00FF88">● অটোমেটেড</text>
        <animateTransform attributeName="transform" type="translate"
          values="30,120; 30,108; 30,120" dur="4s" repeatCount="indefinite"/>
      </g>

      {/* Orders Card */}
      <g transform="translate(380, 150)">
        <rect width="110" height="60" rx="10" fill="rgba(10,22,40,0.9)" stroke="rgba(0,255,136,0.3)" strokeWidth="1"/>
        <text x="10" y="20" fontSize="8" fill="rgba(107,139,174,0.7)">নতুন অর্ডার</text>
        <text x="10" y="40" fontSize="22" fontWeight="700" fill="#00FF88" fontFamily="Exo 2">+124</text>
        <text x="10" y="54" fontSize="8" fill="#00FF88">↑ 38% আজকে</text>
        <animateTransform attributeName="transform" type="translate"
          values="380,150; 380,134; 380,150" dur="5s" repeatCount="indefinite"/>
      </g>

      {/* Revenue Card */}
      <g transform="translate(360, 290)">
        <rect width="120" height="58" rx="10" fill="rgba(10,22,40,0.9)" stroke="rgba(255,107,53,0.3)" strokeWidth="1"/>
        <text x="10" y="18" fontSize="8" fill="rgba(107,139,174,0.7)">মাসিক আয়</text>
        <text x="10" y="40" fontSize="18" fontWeight="700" fill="#FF6B35" fontFamily="Exo 2">৳৪,২০০০</text>
        <text x="10" y="52" fontSize="8" fill="#FFD700">★ রেকর্ড মাস!</text>
        <animateTransform attributeName="transform" type="translate"
          values="360,290; 360,276; 360,290" dur="6s" repeatCount="indefinite"/>
      </g>

      {/* Connecting lines with data flow dots */}
      <g opacity="0.4">
        <line x1="130" y1="155" x2="190" y2="175" stroke="#00C8FF" strokeWidth="1" strokeDasharray="4,4"/>
        <line x1="375" y1="180" x2="330" y2="175" stroke="#00FF88" strokeWidth="1" strokeDasharray="4,4"/>
        <line x1="370" y1="315" x2="310" y2="290" stroke="#FF6B35" strokeWidth="1" strokeDasharray="4,4"/>

        {/* Animated data dots */}
        <circle r="3" fill="#00C8FF">
          <animateMotion path="M130,155 L190,175" dur="2s" repeatCount="indefinite"/>
        </circle>
        <circle r="3" fill="#00FF88">
          <animateMotion path="M375,180 L330,175" dur="2.5s" repeatCount="indefinite"/>
        </circle>
        <circle r="3" fill="#FF6B35">
          <animateMotion path="M370,315 L310,290" dur="3s" repeatCount="indefinite"/>
        </circle>
      </g>

      {/* Floating particles */}
      {[
        [420, 60, 3, 0], [80, 350, 2, 1], [300, 430, 2.5, 0.5],
        [460, 350, 2, 1.5], [50, 200, 1.5, 2], [490, 200, 2, 0.8]
      ].map(([cx, cy, r, d], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#00C8FF" opacity="0.5">
          <animate attributeName="opacity" values="0.5;0.1;0.5" dur={`${3+d}s`} repeatCount="indefinite"/>
          <animate attributeName="cy" values={`${cy};${cy-10};${cy}`} dur={`${4+d}s`} repeatCount="indefinite"/>
        </circle>
      ))}
    </svg>
  )
}

export default function Hero() {
  const counterRef = useRef(null)

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      background: 'var(--grad-hero)',
      display: 'flex', alignItems: 'center',
      padding: '100px 5% 60px',
      position: 'relative',
      overflow: 'hidden',
    }} className="grid-bg">

      {/* Background orbs */}
      <div className="orb" style={{ width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(0,87,255,0.12), transparent)', top: '-100px', left: '-100px', animationDuration: '10s' }}/>
      <div className="orb" style={{ width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(0,200,255,0.08), transparent)', bottom: '-50px', right: '10%', animationDuration: '7s', animationDelay: '-3s' }}/>

      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', position: 'relative', zIndex: 1 }}>

        {/* Left Content */}
        <div>
          <div className="section-badge">
            <span className="dot"/>
            বাংলাদেশের #১ ই-কমার্স আইটি পার্টনার
          </div>

          <h1 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)', fontWeight: 900, marginBottom: '20px', lineHeight: 1.1 }}>
            আপনার ই-কমার্স{' '}
            <span className="gradient-text">অটোমেট</span>{' '}
            করুন,<br/>
            <span style={{ color: 'var(--clr-heading)' }}>ব্যবসা </span>
            <span className="gradient-text-accent">স্কেল</span> করুন
          </h1>

          <p style={{ fontSize: '1.1rem', color: 'var(--clr-text-dim)', marginBottom: '36px', maxWidth: '520px', lineHeight: 1.85 }}>
            স্টোর সেটআপ থেকে অফিস প্রতিষ্ঠা, অটোমেশন থেকে ডিজিটাল মার্কেটিং — Ashran IT Solutions আপনার সম্পূর্ণ ই-কমার্স যাত্রার বিশ্বস্ত প্রযুক্তি অংশীদার।
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '50px' }}>
            <a href="#contact" className="btn-primary"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
              ফ্রি কনসালটেশন নিন <ChevronRight size={18} />
            </a>
            <a href="#services" className="btn-outline"
              onClick={e => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }) }}>
              <Play size={16} /> সেবাসমূহ দেখুন
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
            {[
              { num: '200+', label: 'সফল প্রজেক্ট', icon: <ShoppingCart size={16}/> },
              { num: '98%', label: 'ক্লায়েন্ট সন্তুষ্টি', icon: <TrendingUp size={16}/> },
              { num: '50+', label: 'বিশেষজ্ঞ দল', icon: <Zap size={16}/> },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--clr-heading)' }}>
                  {s.num}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--clr-text-dim)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  {s.icon} {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Illustration */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <EcomIllustration />
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        color: 'var(--clr-text-dim)', fontSize: '0.75rem',
      }}>
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, transparent, var(--clr-primary))', animation: 'pulse-v 2s infinite' }}/>
      </div>

      <style>{`
        @keyframes pulse-v {
          0%,100% { opacity: 0.3; transform: scaleY(0.8); }
          50% { opacity: 1; transform: scaleY(1); }
        }
        @media (max-width: 900px) {
          #hero > .container { grid-template-columns: 1fr !important; text-align: center; }
          #hero > .container > div:first-child { order: 2; }
          #hero > .container > div:last-child { order: 1; }
          #hero > .container > div:first-child > div { justify-content: center; }
          #hero > .container > div:first-child > p { margin: 0 auto 36px; }
        }
      `}</style>
    </section>
  )
}
