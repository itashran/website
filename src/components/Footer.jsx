import { Facebook, Instagram, Linkedin, Youtube, ArrowUp } from 'lucide-react'

const links = {
  'সেবাসমূহ': ['ই-কমার্স স্টোর', 'অটোমেশন', 'অফিস সেটআপ', 'ডিজিটাল মার্কেটিং', 'ব্র্যান্ডিং'],
  'কোম্পানি': ['আমাদের সম্পর্কে', 'ক্যারিয়ার', 'ব্লগ', 'পোর্টফোলিও'],
  'আইনি': ['গোপনীয়তা নীতি', 'সেবার শর্তাবলী', 'রিফান্ড পলিসি'],
}

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer style={{
      background: '#03070F',
      borderTop: '1px solid rgba(0,200,255,0.08)',
      padding: '60px 5% 30px',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr repeat(3, 1fr)', gap: '40px', marginBottom: '50px' }} className="footer-grid">

          {/* Brand */}
          <div>
            <img src="/logo.png" alt="Ashran IT Solutions" style={{ height: '48px', marginBottom: '20px' }}/>
            <p style={{ fontSize: '0.88rem', color: 'var(--clr-text-dim)', lineHeight: 1.85, maxWidth: '280px', marginBottom: '24px' }}>
              বাংলাদেশের উদ্যোক্তাদের জন্য সম্পূর্ণ ই-কমার্স আইটি সমাধান। স্টোর সেটআপ থেকে ব্যবসা স্কেল পর্যন্ত।
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              {[
                { icon: <Facebook size={18}/>, href: '#', color: '#1877F2' },
                { icon: <Instagram size={18}/>, href: '#', color: '#E1306C' },
                { icon: <Linkedin size={18}/>, href: '#', color: '#0A66C2' },
                { icon: <Youtube size={18}/>, href: '#', color: '#FF0000' },
              ].map((s, i) => (
                <a key={i} href={s.href}
                  style={{
                    width: '38px', height: '38px', borderRadius: '10px',
                    background: 'rgba(255,255,255,0.04)', border: '1px solid var(--clr-border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--clr-text-dim)', transition: 'all 0.3s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = s.color + '20'; e.currentTarget.style.borderColor = s.color + '40'; e.currentTarget.style.color = s.color; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'var(--clr-border)'; e.currentTarget.style.color = 'var(--clr-text-dim)'; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '18px', color: 'var(--clr-heading)' }}>{title}</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {items.map(item => (
                  <li key={item}>
                    <a href="#" style={{ fontSize: '0.85rem', color: 'var(--clr-text-dim)', transition: 'color 0.3s' }}
                      onMouseEnter={e => e.target.style.color = 'var(--clr-primary)'}
                      onMouseLeave={e => e.target.style.color = 'var(--clr-text-dim)'}
                    >{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{
          borderTop: '1px solid var(--clr-border)', paddingTop: '24px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px'
        }}>
          <p style={{ fontSize: '0.82rem', color: 'var(--clr-text-dim)' }}>
            © {new Date().getFullYear()} Ashran IT Solutions. সর্বস্বত্ব সংরক্ষিত।
          </p>
          <p style={{ fontSize: '0.82rem', color: 'var(--clr-text-dim)' }}>
            ❤️ বাংলাদেশের উদ্যোক্তাদের জন্য তৈরি
          </p>
          <button onClick={scrollTop}
            style={{
              width: '40px', height: '40px', borderRadius: '10px',
              background: 'rgba(0,200,255,0.08)', border: '1px solid rgba(0,200,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--clr-primary)', cursor: 'pointer', transition: 'all 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,200,255,0.15)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,200,255,0.08)'}
          >
            <ArrowUp size={18}/>
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 500px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
