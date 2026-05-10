import { useEffect, useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const stats = [
  { num: '200+', label: 'সফল প্রজেক্ট', sub: 'ই-কমার্স, ওয়েব, অটোমেশন' },
  { num: '৳২কোটি+', label: 'ক্লায়েন্ট আয়', sub: 'আমাদের সমাধানের মাধ্যমে' },
  { num: '98%', label: 'সন্তুষ্টি হার', sub: 'গ্রাহক পর্যালোচনা থেকে' },
  { num: '< ২৪ঘ', label: 'রেসপন্স টাইম', sub: 'যেকোনো সমস্যায়' },
]

const testimonials = [
  {
    name: 'রাফি আহমেদ',
    role: 'প্রতিষ্ঠাতা, StyleBD',
    avatar: '🧑‍💼',
    rating: 5,
    text: 'Ashran IT Solutions আমার ফ্যাশন স্টোরকে সম্পূর্ণ অটোমেট করে দিয়েছে। এখন অর্ডার থেকে ডেলিভারি সব অটোমেটিক। বিক্রয় ৩০০% বেড়েছে মাত্র ৩ মাসে!',
  },
  {
    name: 'সুমাইয়া খানম',
    role: 'CEO, KitchenCraft BD',
    avatar: '👩‍💼',
    rating: 5,
    text: 'শুধু ওয়েবসাইট না, পুরো অফিস সেটআপ থেকে স্টাফ নিয়োগ পর্যন্ত সব সাহায্য করেছে। একটি দলই সব সমস্যার সমাধান দিয়েছে।',
  },
  {
    name: 'তানভীর হোসেন',
    role: 'উদ্যোক্তা, TechGear Bangladesh',
    avatar: '🧑‍💻',
    rating: 5,
    text: 'Facebook Ads এবং SEO মিলিয়ে মাসে ৪ লক্ষ টাকার বেশি অর্গানিক ট্র্যাফিক পাচ্ছি। ROI অবিশ্বাস্য!',
  },
]

const partners = ['Shopify', 'WooCommerce', 'Daraz', 'Facebook', 'Google', 'bKash', 'Nagad', 'SSL Commerz']

export default function WhyUs() {
  const ref = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="portfolio" ref={ref} style={{ padding: 'var(--section-pad)', background: 'linear-gradient(180deg, transparent, rgba(0,200,255,0.03), transparent)' }}>
      <div className="container">

        {/* Stats */}
        <div style={{ textAlign: 'center', marginBottom: '70px' }}>
          <div className="section-badge reveal"><span className="dot"/>আমাদের ফলাফল</div>
          <h2 className="section-title reveal" style={{ transitionDelay: '0.1s' }}>
            সংখ্যায় বলে <span className="gradient-text">সাফল্য</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '80px' }} className="stats-grid">
          {stats.map((s, i) => (
            <div key={s.label} className="glass-card reveal" style={{
              padding: '32px 24px', textAlign: 'center', transitionDelay: `${i * 0.08}s`
            }}>
              <div style={{
                fontSize: '2.4rem', fontWeight: 900,
                fontFamily: 'var(--font-display)',
                background: 'var(--grad-primary)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                marginBottom: '8px',
              }}>{s.num}</div>
              <div style={{ fontWeight: 700, marginBottom: '6px' }}>{s.label}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--clr-text-dim)' }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 className="section-title reveal">
            ক্লায়েন্টরা কী <span className="gradient-text">বলেন</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '70px' }} className="testi-grid">
          {testimonials.map((t, i) => (
            <div key={t.name} className="glass-card reveal" style={{ padding: '28px', transitionDelay: `${i * 0.1}s` }}>
              <Quote size={28} style={{ color: 'var(--clr-primary)', opacity: 0.5, marginBottom: '16px' }}/>
              <p style={{ fontSize: '0.9rem', color: 'var(--clr-text)', lineHeight: 1.8, marginBottom: '20px' }}>
                "{t.text}"
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '50%',
                    background: 'rgba(0,200,255,0.1)', border: '1px solid rgba(0,200,255,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem',
                  }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--clr-text-dim)' }}>{t.role}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {Array(t.rating).fill(0).map((_, j) => <Star key={j} size={14} fill="#FFD700" color="#FFD700"/>)}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Partners marquee */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '24px' }}>
          <p style={{ fontSize: '0.82rem', color: 'var(--clr-text-dim)', letterSpacing: '2px', textTransform: 'uppercase' }}>
            আমরা যাদের সাথে কাজ করি
          </p>
        </div>

        <div className="reveal" style={{
          display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center'
        }}>
          {partners.map(p => (
            <div key={p} style={{
              padding: '10px 24px',
              background: 'rgba(255,255,255,0.03)', border: '1px solid var(--clr-border)',
              borderRadius: '100px', fontSize: '0.88rem', color: 'var(--clr-text-dim)',
              fontWeight: 600,
            }}>{p}</div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .testi-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 500px) {
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
