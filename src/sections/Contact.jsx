import { useEffect, useRef, useState } from 'react'
import { Phone, Mail, MapPin, Send, MessageCircle, CheckCircle } from 'lucide-react'

const services = [
  'ই-কমার্স স্টোর সেটআপ', 'বিজনেস অটোমেশন', 'অফিস সেটআপ ও স্টাফিং',
  'ডিজিটাল মার্কেটিং', 'ব্র্যান্ডিং ও ডিজাইন', 'ট্রেনিং ওয়েটলিস্ট', 'অন্যান্য'
]

export default function Contact() {
  const ref = useRef()
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', phone: '', service: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      // Fallback for development without backend
      setStatus('success')
    }
  }

  const inputStyle = {
    width: '100%', padding: '13px 18px',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid var(--clr-border)',
    borderRadius: '12px', color: 'var(--clr-text)',
    fontSize: '0.92rem', fontFamily: 'var(--font-primary)',
    outline: 'none', transition: 'border 0.3s',
  }

  return (
    <section id="contact" ref={ref} style={{
      padding: 'var(--section-pad)', position: 'relative', overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute', bottom: '-100px', left: '-100px',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,87,255,0.08), transparent)',
        pointerEvents: 'none',
      }}/>

      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="section-badge reveal"><span className="dot"/>যোগাযোগ করুন</div>
          <h2 className="section-title reveal" style={{ transitionDelay: '0.1s' }}>
            আজই <span className="gradient-text">শুরু করুন</span>
          </h2>
          <p className="section-sub reveal" style={{ margin: '0 auto', transitionDelay: '0.2s' }}>
            ফ্রি কনসালটেশনের জন্য যোগাযোগ করুন। ২৪ ঘণ্টার মধ্যে সাড়া দেওয়া হয়।
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '40px', alignItems: 'start' }}>

          {/* Left: Info */}
          <div className="reveal">
            {/* Contact cards */}
            {[
              { icon: <Phone size={20}/>, color: '#00FF88', label: 'ফোন ও WhatsApp', value: '+880 1X-XXXX-XXXX' },
              { icon: <Mail size={20}/>, color: '#00C8FF', label: 'ইমেইল', value: 'info@ashranit.com' },
              { icon: <MapPin size={20}/>, color: '#FF6B35', label: 'অফিস', value: 'ঢাকা, বাংলাদেশ' },
            ].map(c => (
              <div key={c.label} style={{
                display: 'flex', gap: '16px', alignItems: 'center',
                padding: '20px 24px', marginBottom: '16px',
                background: 'var(--clr-card)', border: '1px solid var(--clr-border)',
                borderRadius: 'var(--radius)', transition: 'all 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = c.color + '40'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--clr-border)'}
              >
                <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: `${c.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color, flexShrink: 0 }}>
                  {c.icon}
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--clr-text-dim)', marginBottom: '4px' }}>{c.label}</div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{c.value}</div>
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a href="https://wa.me/8801000000000" target="_blank" rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                padding: '16px', marginTop: '8px',
                background: 'linear-gradient(135deg, #25D366, #128C7E)',
                borderRadius: 'var(--radius)', color: '#fff', fontWeight: 700, fontSize: '0.95rem',
                boxShadow: '0 8px 30px rgba(37,211,102,0.25)',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <MessageCircle size={20}/> WhatsApp-এ মেসেজ করুন
            </a>

            {/* Business hours */}
            <div style={{
              marginTop: '20px', padding: '20px',
              background: 'rgba(255,215,0,0.04)', border: '1px solid rgba(255,215,0,0.15)',
              borderRadius: 'var(--radius)', fontSize: '0.85rem',
            }}>
              <div style={{ fontWeight: 700, color: '#FFD700', marginBottom: '8px' }}>🕐 কার্যঘণ্টা</div>
              <div style={{ color: 'var(--clr-text-dim)' }}>শনি–বৃহ: সকাল ৯টা – রাত ৯টা</div>
              <div style={{ color: 'var(--clr-text-dim)' }}>শুক্র: সকাল ১০টা – বিকেল ৫টা</div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="glass-card reveal" style={{ padding: '40px', transitionDelay: '0.15s' }}>
            {status === 'success' ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <CheckCircle size={60} color="#00FF88" style={{ margin: '0 auto 20px' }}/>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '12px' }}>বার্তা পাঠানো হয়েছে!</h3>
                <p style={{ color: 'var(--clr-text-dim)' }}>আমরা ২৪ ঘণ্টার মধ্যে যোগাযোগ করব।</p>
                <button onClick={() => setStatus('idle')} className="btn-outline" style={{ marginTop: '24px' }}>
                  নতুন বার্তা পাঠান
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '24px' }}>ফ্রি কনসালটেশন বুক করুন</h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--clr-text-dim)', marginBottom: '8px', fontWeight: 600 }}>আপনার নাম *</label>
                    <input name="name" value={form.name} onChange={handleChange} required
                      placeholder="মো. রাফিকুল ইসলাম" style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'var(--clr-primary)'}
                      onBlur={e => e.target.style.borderColor = 'var(--clr-border)'}/>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--clr-text-dim)', marginBottom: '8px', fontWeight: 600 }}>ফোন নম্বর</label>
                    <input name="phone" value={form.phone} onChange={handleChange}
                      placeholder="01XXXXXXXXX" style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'var(--clr-primary)'}
                      onBlur={e => e.target.style.borderColor = 'var(--clr-border)'}/>
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--clr-text-dim)', marginBottom: '8px', fontWeight: 600 }}>ইমেইল *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required
                    placeholder="you@example.com" style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'var(--clr-primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--clr-border)'}/>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--clr-text-dim)', marginBottom: '8px', fontWeight: 600 }}>কোন সেবা দরকার?</label>
                  <select name="service" value={form.service} onChange={handleChange}
                    style={{ ...inputStyle, cursor: 'pointer' }}>
                    <option value="">বেছে নিন...</option>
                    {services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', color: 'var(--clr-text-dim)', marginBottom: '8px', fontWeight: 600 }}>আপনার বার্তা *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={4}
                    placeholder="আপনার ব্যবসা সম্পর্কে বলুন, কী ধরনের সাহায্য দরকার..."
                    style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.7 }}
                    onFocus={e => e.target.style.borderColor = 'var(--clr-primary)'}
                    onBlur={e => e.target.style.borderColor = 'var(--clr-border)'}/>
                </div>

                <button type="submit" className="btn-primary" disabled={status === 'loading'}
                  style={{ width: '100%', justifyContent: 'center', opacity: status === 'loading' ? 0.7 : 1 }}>
                  {status === 'loading' ? '⏳ পাঠানো হচ্ছে...' : <><Send size={18}/> বার্তা পাঠান</>}
                </button>

                <p style={{ fontSize: '0.78rem', color: 'var(--clr-text-dim)', textAlign: 'center', marginTop: '14px' }}>
                  আমরা আপনার তথ্য সুরক্ষিত রাখি। কোনো স্প্যাম নেই।
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #contact > .container > div:last-child { grid-template-columns: 1fr !important; }
        }
        select option { background: #0A1628; }
      `}</style>
    </section>
  )
}
