import { useEffect, useRef } from 'react'
import {
  ShoppingCart, Zap, Building2, Megaphone,
  GraduationCap, Palette, ArrowRight, Package, Globe, BarChart3
} from 'lucide-react'

const services = [
  {
    icon: <ShoppingCart size={28}/>,
    color: '#00C8FF',
    title: 'ই-কমার্স স্টোর সেটআপ',
    titleEn: 'E-Commerce Store Setup',
    desc: 'Shopify, WooCommerce, Daraz, Chaldal — যেকোনো প্ল্যাটফর্মে পেশাদার স্টোর তৈরি। পেমেন্ট গেটওয়ে, প্রোডাক্ট লিস্টিং, লজিস্টিক্স ইন্টিগ্রেশন।',
    tags: ['Shopify', 'WooCommerce', 'Daraz', 'bKash'],
    featured: false,
  },
  {
    icon: <Zap size={28}/>,
    color: '#FFD700',
    title: 'বিজনেস অটোমেশন',
    titleEn: 'Business Automation',
    desc: 'অর্ডার প্রসেসিং, ইনভেন্টরি ম্যানেজমেন্ট, কাস্টমার সার্ভিস বট — পুরো ব্যবসা অটোমেট করুন এবং ঘুমের মধ্যেও আয় করুন।',
    tags: ['Order Bot', 'CRM', 'Auto Invoice', 'WhatsApp'],
    featured: true,
  },
  {
    icon: <Building2 size={28}/>,
    color: '#00FF88',
    title: 'অফিস সেটআপ ও স্টাফিং',
    titleEn: 'Office Setup & Staffing',
    desc: 'আপনার ই-কমার্স অফিস গড়ে তুলুন শূন্য থেকে — অফিস লেআউট, সফটওয়্যার, যন্ত্রপাতি এবং দক্ষ টিম নিয়োগ ও প্রশিক্ষণ।',
    tags: ['Office Layout', 'Team Hiring', 'Training', 'Setup'],
    featured: false,
  },
  {
    icon: <Megaphone size={28}/>,
    color: '#FF6B35',
    title: 'ডিজিটাল মার্কেটিং',
    titleEn: 'Digital Marketing',
    desc: 'Facebook Ads, Google Ads, SEO, কন্টেন্ট মার্কেটিং — ডেটা-চালিত ক্যাম্পেইন যা আপনার বিক্রয় বাড়ায় এবং ব্র্যান্ড তৈরি করে।',
    tags: ['FB Ads', 'Google Ads', 'SEO', 'Content'],
    featured: false,
  },
  {
    icon: <GraduationCap size={28}/>,
    color: '#818CF8',
    title: 'ই-কমার্স ট্রেনিং',
    titleEn: 'E-Commerce Training',
    desc: 'শীঘ্রই আসছে! লাইভ ক্লাস, রেকর্ডেড কোর্স, মেন্টরশিপ — নতুন উদ্যোক্তা থেকে অভিজ্ঞ ব্যবসায়ী সবার জন্য।',
    tags: ['শীঘ্রই', 'Live Class', 'Mentorship', 'Certificate'],
    featured: false,
    comingSoon: true,
  },
  {
    icon: <Palette size={28}/>,
    color: '#F472B6',
    title: 'ব্র্যান্ডিং ও ডিজাইন',
    titleEn: 'Branding & Design',
    desc: 'লোগো, প্যাকেজিং, ওয়েবসাইট UI, প্রোডাক্ট ফটোগ্রাফি — আপনার ব্র্যান্ডকে বাজারে আলাদা করে তুলুন।',
    tags: ['Logo', 'UI/UX', 'Packaging', 'Photo'],
    featured: false,
  },
]

const extraServices = [
  { icon: <Package size={18}/>, label: 'লজিস্টিক্স ও শিপিং' },
  { icon: <Globe size={18}/>, label: 'আন্তর্জাতিক বিক্রয়' },
  { icon: <BarChart3 size={18}/>, label: 'ডেটা অ্যানালিটিক্স' },
]

export default function Services() {
  const ref = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="services" ref={ref} style={{ padding: 'var(--section-pad)', position: 'relative' }}>
      {/* BG accent */}
      <div style={{
        position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)',
        width: '800px', height: '600px',
        background: 'radial-gradient(ellipse, rgba(0,87,255,0.06), transparent 70%)',
        pointerEvents: 'none',
      }}/>

      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '70px' }}>
          <div className="section-badge reveal"><span className="dot"/>আমাদের সেবাসমূহ</div>
          <h2 className="section-title reveal" style={{ transitionDelay: '0.1s' }}>
            সম্পূর্ণ ই-কমার্স <span className="gradient-text">সমাধান</span>
          </h2>
          <p className="section-sub reveal" style={{ margin: '0 auto', transitionDelay: '0.2s' }}>
            একটি স্টোর খোলা থেকে শুরু করে পূর্ণাঙ্গ এন্টারপ্রাইজ অপারেশন — আমরা প্রতিটি পদক্ষেপে আপনার পাশে।
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
        }}>
          {services.map((s, i) => (
            <div key={s.title} className={`glass-card reveal`}
              style={{
                padding: '32px',
                position: 'relative',
                overflow: 'hidden',
                transitionDelay: `${i * 0.08}s`,
                border: s.featured ? `1px solid ${s.color}40` : undefined,
              }}>

              {s.featured && (
                <div style={{
                  position: 'absolute', top: '16px', right: '16px',
                  background: 'var(--grad-primary)', color: '#fff',
                  fontSize: '0.7rem', fontWeight: 700, padding: '4px 12px',
                  borderRadius: '100px', letterSpacing: '1px',
                }}>
                  সবচেয়ে জনপ্রিয়
                </div>
              )}

              {s.comingSoon && (
                <div style={{
                  position: 'absolute', top: '16px', right: '16px',
                  background: 'rgba(129,140,248,0.15)', color: '#818CF8',
                  border: '1px solid rgba(129,140,248,0.3)',
                  fontSize: '0.7rem', fontWeight: 700, padding: '4px 12px',
                  borderRadius: '100px', letterSpacing: '1px',
                }}>
                  শীঘ্রই
                </div>
              )}

              {/* Corner glow */}
              <div style={{
                position: 'absolute', top: '-40px', right: '-40px',
                width: '120px', height: '120px', borderRadius: '50%',
                background: `radial-gradient(circle, ${s.color}20, transparent)`,
                pointerEvents: 'none',
              }}/>

              {/* Icon */}
              <div style={{
                width: '58px', height: '58px',
                background: `${s.color}15`,
                border: `1px solid ${s.color}30`,
                borderRadius: '14px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: s.color, marginBottom: '20px',
              }}>
                {s.icon}
              </div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>{s.title}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--clr-text-dim)', lineHeight: 1.75, marginBottom: '20px' }}>{s.desc}</p>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                {s.tags.map(t => (
                  <span key={t} style={{
                    fontSize: '0.75rem', padding: '3px 10px',
                    background: `${s.color}10`, color: s.color,
                    border: `1px solid ${s.color}25`, borderRadius: '100px',
                    fontWeight: 500,
                  }}>{t}</span>
                ))}
              </div>

              <a href="#contact"
                onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', color: s.color, fontSize: '0.88rem', fontWeight: 600, opacity: s.comingSoon ? 0.5 : 1 }}>
                {s.comingSoon ? 'নোটিফিকেশন পান' : 'আরও জানুন'} <ArrowRight size={16}/>
              </a>
            </div>
          ))}
        </div>

        {/* Extra services strip */}
        <div className="reveal" style={{
          marginTop: '40px', padding: '24px 32px',
          background: 'rgba(0,200,255,0.04)', border: '1px solid rgba(0,200,255,0.1)',
          borderRadius: 'var(--radius-lg)',
          display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '24px',
          justifyContent: 'center',
        }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--clr-text-dim)' }}>আরও সেবা:</span>
          {extraServices.map(s => (
            <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--clr-text-dim)', fontSize: '0.88rem' }}>
              <span style={{ color: 'var(--clr-primary)' }}>{s.icon}</span> {s.label}
            </div>
          ))}
          <a href="#contact"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            style={{ marginLeft: 'auto', color: 'var(--clr-primary)', fontSize: '0.88rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            কাস্টম প্যাকেজ <ArrowRight size={15}/>
          </a>
        </div>
      </div>
    </section>
  )
}
