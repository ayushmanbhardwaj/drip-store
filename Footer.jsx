import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ 
      background: 'rgba(10,10,10,0.8)', backdropFilter: 'blur(30px)', 
      borderTop: '1px solid var(--border)', marginTop: 120, position: 'relative', overflow: 'hidden' 
    }}>
      {/* Subtle Gradient Glow */}
      <div style={{ position: 'absolute', bottom: -100, left: '50%', transform: 'translateX(-50%)', width: '60%', height: 200, background: 'var(--accent)', filter: 'blur(150px)', opacity: 0.05 }} />

      <div className="container" style={{ padding: '80px 24px 60px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 60, marginBottom: 80 }}>
          {/* Brand & Culture */}
          <div style={{ maxWidth: 320 }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, textDecoration: 'none' }}>
              <div style={{ 
                width: 44, height: 44, background: 'var(--accent)', borderRadius: 12, 
                display: 'flex', alignItems: 'center', justifyContent: 'center', 
                fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 22, color: '#0a0a0a',
                boxShadow: '0 0 20px rgba(200,255,0,0.2)'
              }}>D</div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 28, letterSpacing: '-0.02em', color: 'var(--text)' }}>DRIP</span>
            </Link>
            <p style={{ color: 'var(--text3)', fontSize: 14, lineHeight: 1.8, marginBottom: 32 }}>
              We're not just a brand; we're the pulse of the generation. Curating the dopest drops since '24. 🖤
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {['INSTA', 'TIKTOK', 'X', 'YT'].map(s => (
                <button key={s} className="social-btn" style={{
                  padding: '10px 16px', borderRadius: 12, background: 'var(--surface)',
                  border: '1px solid var(--border)', color: 'var(--text2)',
                  fontSize: 10, fontWeight: 900, fontFamily: 'var(--font-mono)', cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}>{s}</button>
              ))}
            </div>
          </div>

          {/* Navigation Segments */}
          {[
            ['CLOSET', [['All Drops', '/shop'], ['Dresses', '/shop?cat=dresses'], ['Top Vibes', '/shop?cat=tops'], ['Bottoms', '/shop?cat=bottoms'], ['Outerwear', '/shop?cat=outerwear']]],
            ['SQUAD', [['My Profile', '/account'], ['Order Track', '/orders'], ['Wishlist', '/wishlist'], ['Bag', '/cart'], ['Newsletter', '#!']]],
            ['HELP', [['Size Guide', '#!'], ['Returns', '#!'], ['Shipping', '#!'], ['Our Story', '#!'], ['Support', '#!']]],
          ].map(([title, links], idx) => (
            <div key={title} className="footer-links animate-in" style={{ animationDelay: `${0.1 * idx}s` }}>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 13, marginBottom: 24, letterSpacing: '0.15em', color: 'var(--text)', textTransform: 'uppercase' }}>{title}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {links.map(([label, href]) => (
                  <Link key={label} to={href} className="footer-link" style={{ 
                    color: 'var(--text3)', fontSize: 14, textDecoration: 'none', transition: 'all 0.2s',
                    width: 'fit-content'
                  }}>{label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 20 }}>🇮🇳</span>
            <p style={{ color: 'var(--text3)', fontSize: 12, fontFamily: 'var(--font-mono)', fontWeight: 700 }}>© 2025 DRIP STORE. CRAFTED BY VIBE MASTERS.</p>
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            {['PRIVACY', 'TERMS', 'COOKIES'].map(t => (
              <a key={t} href="#!" style={{ color: 'var(--text3)', fontSize: 11, fontWeight: 900, fontFamily: 'var(--font-mono)', textDecoration: 'none', letterSpacing: '0.05em' }} className="footer-meta-link">{t}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .social-btn:hover { background: var(--accent) !important; color: #0a0a0a !important; border-color: var(--accent) !important; transform: translateY(-4px); box-shadow: 0 10px 20px rgba(200,255,0,0.2); }
        .footer-link:hover { color: var(--accent) !important; padding-left: 4px; }
        .footer-meta_link:hover { color: var(--text) !important; }
        @media (max-width: 600px) { footer { margin-top: 80px !important; } .container { padding: 60px 24px 40px !important; } }
      `}</style>
    </footer>
  );
}
