import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const NavLink = ({ to, label }) => {
  const location = useLocation();
  
  // Precise matching logic
  const isActive = React.useMemo(() => {
    const [toPath, toQuery] = to.split('?');
    const currentPath = location.pathname;
    const currentSearch = location.search;

    // Home is a special case
    if (to === '/') return currentPath === '/';

    // If paths don't match, definitely not active
    if (currentPath !== toPath) return false;

    // If 'to' has a query (like ?cat=bottoms), it must match the current search
    if (toQuery) return currentSearch.includes(toQuery);

    // If 'to' has NO query (like /shop), it's only active if current search is also empty
    return !currentSearch;
  }, [location, to]);

  return (
    <Link
      to={to}
      className={`nav-link ${isActive ? 'active' : ''}`}
      style={{
        padding: '8px 14px',
        borderRadius: 8,
        fontSize: 14,
        fontWeight: 500,
        color: isActive ? 'var(--accent)' : 'var(--text2)',
        transition: 'all 0.2s',
        fontFamily: 'var(--font-display)',
        background: isActive ? 'rgba(200,255,0,0.05)' : 'transparent',
      }}
    >
      {label}
    </Link>
  );
};

export default function Navbar() {
  const { state, dispatch, cartCount } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQ.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQ)}`);
      setSearchOpen(false);
      setSearchQ('');
    }
  };

  const navItems = [
    ['/', 'Home'],
    ['/shop', 'Shop'],
    ['/shop?cat=dresses', 'Dresses'],
    ['/shop?cat=tops', 'Tops'],
    ['/shop?cat=bottoms', 'Bottoms']
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'all 0.3s ease', height: 72,
      }}>
        <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <Link to="/" className="logo" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="logo-icon" style={{
              width: 36, height: 36, background: 'var(--accent)', borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: '#0a0a0a'
            }}>D</div>
            <span className="logo-text" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em' }}>DRIP</span>
          </Link>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            {navItems.map(([path, label]) => (
              <NavLink key={path} to={path} label={label} />
            ))}
          </div>

          {/* Actions */}
          <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Search Toggle */}
            <button onClick={() => setSearchOpen(!searchOpen)} className="nav-btn" aria-label="Search">
              <span role="img" aria-label="search">🔍</span>
            </button>

            {/* Wishlist */}
            {state.user && (
              <Link to="/wishlist" className="nav-btn" style={{ position: 'relative' }}>
                <span role="img" aria-label="wishlist">💜</span>
                {state.wishlist.length > 0 && (
                  <span className="badge-count">{state.wishlist.length}</span>
                )}
              </Link>
            )}

            {/* Cart */}
            <Link to="/cart" className="nav-btn" style={{ position: 'relative' }}>
              <span role="img" aria-label="cart">🛒</span>
              {cartCount > 0 && (
                <span className="badge-count accent">{cartCount}</span>
              )}
            </Link>

            {/* User Account */}
            {state.user ? (
              <button
                onClick={() => navigate('/account')}
                className="user-profile-btn"
                style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px',
                  background: 'var(--surface)', borderRadius: 10, border: '1px solid var(--border)',
                  color: 'var(--text)', fontSize: 13, fontFamily: 'var(--font-display)', fontWeight: 600
                }}
              >
                <div className="avatar" style={{
                  width: 28, height: 28, borderRadius: '50%', background: 'var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 800, color: '#0a0a0a'
                }}>{state.user.name?.[0]?.toUpperCase()}</div>
                <span className="hide-mobile">{state.user.name?.split(' ')[0]}</span>
              </button>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>
            )}

            {/* Mobile Menu Toggle */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="hamburger-btn" aria-label="Toggle menu">
              <div className={`hamburger-icon ${menuOpen ? 'open' : ''}`}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </button>
          </div>
        </div>

        {/* Search Bar Overlay */}
        {searchOpen && (
          <div className="search-overlay animate-in" style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', padding: '12px 0' }}>
            <div className="container">
              <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8 }}>
                <input
                  autoFocus
                  value={searchQ}
                  onChange={e => setSearchQ(e.target.value)}
                  placeholder="Search for clothes, styles, vibes..."
                  style={{ flex: 1 }}
                />
                <button type="submit" className="btn btn-primary">Search</button>
                <button type="button" onClick={() => setSearchOpen(false)} className="btn btn-ghost">✕</button>
              </form>
            </div>
          </div>
        )}

        {/* Mobile Menu Overlay */}
        {menuOpen && (
          <div className="mobile-menu-overlay animate-in" style={{
            background: 'var(--bg2)', borderTop: '1px solid var(--border)',
            padding: '16px 0'
          }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[
                ...navItems,
                ['/cart', `Cart (${cartCount})`],
                ['/account', 'Account'],
                ['/orders', 'My Orders']
              ].map(([path, label]) => (
                <Link key={path} to={path} className="mobile-nav-link">{label}</Link>
              ))}
              {state.user && (
                <button onClick={() => dispatch({ type: 'LOGOUT' })} className="mobile-nav-link logout-btn">Logout</button>
              )}
            </div>
          </div>
        )}
      </nav>

      <style>{`
        .nav-btn {
          width: 40, height: 40;
          width: 40px; height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          color: var(--text2);
          transition: all 0.2s;
          font-size: 18px;
        }
        .nav-btn:hover { background: var(--surface); color: var(--text); }
        
        .badge-count {
          position: absolute; top: 4px; right: 4px; width: 16px; height: 16px;
          background: var(--accent3); border-radius: 50%; fontSize: 9px;
          display: flex; alignItems: center; justifyContent: center;
          color: #fff; fontWeight: 700; font-size: 9px;
        }
        .badge-count.accent { background: var(--accent); color: #0a0a0a; font-size: 10px; width: 18px; height: 18px; top: 2px; right: 2px; }

        .hamburger-btn { display: none; padding: 8px; }
        .hamburger-icon { display: flex; flex-direction: column; gap: 4px; width: 20px; }
        .hamburger-icon span { display: block; width: 20px; height: 2px; background: var(--text); border-radius: 2px; transition: all 0.3s; }
        .hamburger-icon.open span:nth-child(1) { transform: rotate(45deg) translateY(8px); }
        .hamburger-icon.open span:nth-child(2) { opacity: 0; }
        .hamburger-icon.open span:nth-child(3) { transform: rotate(-45deg) translateY(-8px); }

        .mobile-nav-link {
          padding: 12px 16px; border-radius: 8px; color: var(--text2);
          font-family: var(--font-display); fontWeight: 600; fontSize: 15px;
          display: block; transition: all 0.2s;
        }
        .mobile-nav-link:hover { background: var(--surface); color: var(--text); }
        .logout-btn { color: var(--red); text-align: left; width: 100%; }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: block !important; }
          .hide-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
