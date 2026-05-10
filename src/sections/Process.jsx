import { useEffect, useRef } from 'react'
import { MessageSquare, Search, Code2, Rocket, HeartHandshake } from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: <MessageSquare size={24}/>,
    color: '#00C8FF',
    title: 'ফ্রি কনসালটেশন',
    desc: 'আপনার ব্যবসার লক্ষ্য, চ্যালেঞ্জ এবং বাজেট নিয়ে আলোচনা করি। কোনো চার্জ ছাড়াই।',
  },
  {
    num: '02',
    icon: <Search size={24}/>,
    color: '#FFD700',
    title: 'কাস্টম পরিকল্পনা',
    desc: 'আপনার জন্য কাস্টমাইজড রোডম্যাপ তৈরি করি — টেকনোলজি স্ট্যাক, টাইমলাইন, এবং KPI।',
  },
  {
    num: '03',
    icon: <Code2 size={24}/>,
    color: '#00FF88',
    title: 'বাস্তবায়ন',
    desc: 'আমাদের বিশেষজ্ঞ দল দ্রুত ও নিখুঁতভাবে প্রজেক্ট ডেলিভার করে। সাপ্তাহিক আপডেট।',
  },
  {
    num: '04',
    icon: <Rocket size={24}/>,
    color: '#FF6B35',
    title: 'লঞ্চ ও স্কেল',
    desc: 'আপনার ব্যবসা লাইভ হয় এবং আমরা অপটিমাইজ করতে থাকি। বিক্রয় বাড়তে শুরু করে।',
  },
  {
    num: '05',
    icon: <HeartHandshake size={24}/>,
    color: '#818CF8',
    title: 'দীর্ঘমেয়াদী অংশীদারিত্ব',
    desc: 'আমরা শুধু ভেন্ডর না, আমরা আপনার টেকনোলজি পার্টনার। সব সময় পাশে থাকি।',
  },
]

export default function Process() {
  const ref = useRef()

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="process" ref={ref} style={{
      padding: 'var(--section-pad)',
      background: 'linear-gradient(180deg, transparent, rgba(0,87,255,0.04), transparent)',
      position: 'relative',
    }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '70px' }}>
          <div className="section-badge reveal"><span className="dot"/>কিভাবে কাজ করি</div>
          <h2 className="section-title reveal" style={{ transitionDelay: '0.1s' }}>
            সফলতার <span className="gradient-text">৫ ধাপ</span>
          </h2>
          <p className="section-sub reveal" style={{ margin: '0 auto', transitionDelay: '0.2s' }}>
            প্রথম কথোপকথন থেকে ব্যবসার পূর্ণ বিকাশ পর্যন্ত আমাদের প্রমাণিত পদ্ধতি।
          </p>
        </div>

        {/* Desktop: Horizontal timeline */}
        <div style={{ position: 'relative' }}>
          {/* Connecting line */}
          <div style={{
            position: 'absolute', top: '44px', left: '10%', right: '10%',
            height: '2px',
            background: 'linear-gradient(90deg, #00C8FF, #FFD700, #00FF88, #FF6B35, #818CF8)',
            opacity: 0.3,
            zIndex: 0,
          }} className="process-line"/>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '20px',
            position: 'relative', zIndex: 1,
          }} className="process-grid">
            {steps.map((s, i) => (
              <div key={s.num} className="reveal" style={{ transitionDelay: `${i * 0.12}s`, textAlign: 'center' }}>
                {/* Circle */}
                <div style={{
                  width: '88px', height: '88px', borderRadius: '50%',
                  background: `${s.color}12`,
                  border: `2px solid ${s.color}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                  color: s.color,
                  position: 'relative',
                  boxShadow: `0 0 30px ${s.color}20`,
                  transition: 'all 0.3s',
                }}>
                  {s.icon}
                  <span style={{
                    position: 'absolute', top: '-8px', right: '-4px',
                    width: '28px', height: '28px', borderRadius: '50%',
                    background: s.color, color: '#050B18',
                    fontSize: '0.7rem', fontWeight: 800,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-display)',
                  }}>{s.num}</span>
                </div>

                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '10px' }}>{s.title}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--clr-text-dim)', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="reveal" style={{
          textAlign: 'center', marginTop: '60px',
          padding: '40px',
          background: 'var(--grad-card)',
          border: '1px solid var(--clr-border)',
          borderRadius: 'var(--radius-lg)',
        }}>
          <p style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '8px' }}>
            শুরু করতে কতদিন লাগে?
          </p>
          <p style={{ color: 'var(--clr-text-dim)', marginBottom: '24px' }}>
            আলোচনার ২৪ ঘণ্টার মধ্যে কাজ শুরু হয়। মোবাইলে যোগাযোগ করুন বা ফর্ম পূরণ করুন।
          </p>
          <a href="#contact"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-primary">
            এখনই শুরু করুন →
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .process-grid { grid-template-columns: 1fr !important; }
          .process-line { display: none; }
        }
        @media (max-width: 600px) {
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
