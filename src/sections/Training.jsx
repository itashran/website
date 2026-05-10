import { useEffect, useRef, useState } from 'react'
import { GraduationCap, BookOpen, Users, Award, Bell } from 'lucide-react'

const courses = [
  {
    icon: '🛒',
    title: 'ই-কমার্স শুরু থেকে সফলতা',
    level: 'শিক্ষানবিশ',
    levelColor: '#00FF88',
    topics: ['প্রোডাক্ট রিসার্চ', 'স্টোর সেটআপ', 'পেমেন্ট গেটওয়ে', 'প্রথম বিক্রয়'],
    duration: '৮ সপ্তাহ',
  },
  {
    icon: '⚡',
    title: 'অটোমেশন মাস্টারক্লাস',
    level: 'মধ্যবর্তী',
    levelColor: '#00C8FF',
    topics: ['অর্ডার অটোমেশন', 'CRM সেটআপ', 'চ্যাটবট', 'রিপোর্টিং'],
    duration: '৬ সপ্তাহ',
  },
  {
    icon: '📢',
    title: 'ডিজিটাল মার্কেটিং প্রো',
    level: 'উন্নত',
    levelColor: '#FF6B35',
    topics: ['Facebook Ads', 'Google Shopping', 'SEO', 'ইনফ্লুয়েন্সার'],
    duration: '১০ সপ্তাহ',
  },
]

export default function Training() {
  const ref = useRef()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const handleWaitlist = (e) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section id="training" ref={ref} style={{
      padding: 'var(--section-pad)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: '-100px', right: '-100px',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(129,140,248,0.08), transparent)',
        pointerEvents: 'none',
      }}/>

      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>

          {/* Left */}
          <div>
            <div className="section-badge reveal"><span className="dot" style={{ background: '#818CF8' }}/>শিক্ষা প্রোগ্রাম</div>

            <h2 className="section-title reveal" style={{ transitionDelay: '0.1s' }}>
              শিখুন, গড়ুন,{' '}
              <span style={{ background: 'linear-gradient(135deg, #818CF8, #F472B6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                সফল হন
              </span>
            </h2>

            <p className="reveal" style={{ color: 'var(--clr-text-dim)', marginBottom: '28px', lineHeight: 1.85, transitionDelay: '0.2s' }}>
              Ashran IT Solutions শীঘ্রই বাংলাদেশের সেরা ই-কমার্স শিক্ষা প্ল্যাটফর্ম চালু করছে। লাইভ মেন্টরশিপ, প্র্যাক্টিক্যাল প্রজেক্ট এবং সার্টিফিকেশন সহ।
            </p>

            <div className="reveal" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px', transitionDelay: '0.3s' }}>
              {[
                { icon: <BookOpen size={18}/>, text: '২০+ কোর্স', color: '#818CF8' },
                { icon: <Users size={18}/>, text: 'লাইভ মেন্টরশিপ', color: '#00C8FF' },
                { icon: <Award size={18}/>, text: 'সার্টিফিকেট', color: '#FFD700' },
                { icon: <GraduationCap size={18}/>, text: 'বাংলায় শিক্ষা', color: '#00FF88' },
              ].map(f => (
                <div key={f.text} style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '14px', background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--clr-border)', borderRadius: '12px',
                  color: f.color, fontSize: '0.88rem', fontWeight: 500,
                }}>
                  {f.icon} {f.text}
                </div>
              ))}
            </div>

            {/* Waitlist form */}
            <div className="reveal" style={{ transitionDelay: '0.4s' }}>
              {!submitted ? (
                <div>
                  <p style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '12px', color: 'var(--clr-heading)' }}>
                    <Bell size={16} style={{ display: 'inline', marginRight: '8px', color: '#818CF8' }}/>
                    আর্লি অ্যাক্সেস পেতে নাম লেখান:
                  </p>
                  <form onSubmit={handleWaitlist} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <input
                      type="email"
                      placeholder="আপনার ইমেইল"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      style={{
                        flex: 1, minWidth: '220px', padding: '12px 18px',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid var(--clr-border)', borderRadius: '100px',
                        color: 'var(--clr-text)', fontSize: '0.9rem',
                        outline: 'none', fontFamily: 'var(--font-primary)',
                      }}
                    />
                    <button type="submit" className="btn-primary" style={{ background: 'linear-gradient(135deg, #818CF8, #F472B6)', boxShadow: 'none' }}>
                      নোটিফাই করুন
                    </button>
                  </form>
                </div>
              ) : (
                <div style={{
                  padding: '20px 24px', background: 'rgba(0,255,136,0.06)',
                  border: '1px solid rgba(0,255,136,0.2)', borderRadius: '12px',
                  color: '#00FF88', fontWeight: 600,
                }}>
                  ✓ চমৎকার! লঞ্চের সাথে সাথে আপনাকে জানানো হবে।
                </div>
              )}
            </div>
          </div>

          {/* Right: Course cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {courses.map((c, i) => (
              <div key={c.title} className={`glass-card reveal`}
                style={{ padding: '24px', transitionDelay: `${0.1 + i * 0.1}s`, position: 'relative', overflow: 'hidden' }}>

                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '80px', height: '80px', borderRadius: '50%', background: `radial-gradient(circle, ${c.levelColor}15, transparent)` }}/>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '1.8rem' }}>{c.icon}</span>
                    <div>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{c.title}</h3>
                      <span style={{ fontSize: '0.75rem', color: c.levelColor, fontWeight: 600 }}>{c.level} · {c.duration}</span>
                    </div>
                  </div>
                  <span style={{
                    fontSize: '0.7rem', padding: '4px 10px',
                    background: 'rgba(129,140,248,0.1)', color: '#818CF8',
                    border: '1px solid rgba(129,140,248,0.2)', borderRadius: '100px',
                    fontWeight: 700, whiteSpace: 'nowrap',
                  }}>শীঘ্রই</span>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {c.topics.map(t => (
                    <span key={t} style={{
                      fontSize: '0.75rem', padding: '3px 10px',
                      background: 'rgba(255,255,255,0.04)', color: 'var(--clr-text-dim)',
                      border: '1px solid var(--clr-border)', borderRadius: '100px',
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #training > .container > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
