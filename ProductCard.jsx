import React, { useState, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product }) {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);

  const inWishlist = useMemo(() => 
    state.wishlist.includes(product.id), 
    [state.wishlist, product.id]
  );

  const discount = useMemo(() => 
    Math.round((1 - product.price / product.originalPrice) * 100),
    [product.price, product.originalPrice]
  );

  const handleWishlist = useCallback((e) => {
    e.stopPropagation();
    if (!state.user) {
      navigate('/login');
      return;
    }
    dispatch({ type: 'TOGGLE_WISHLIST', payload: product.id });
  }, [state.user, product.id, dispatch, navigate]);

  const handleQuickAdd = useCallback((e) => {
    e.stopPropagation();
    if (!state.user) {
      navigate('/login');
      return;
    }
    dispatch({
      type: 'ADD_TO_CART',
      payload: { 
        product, 
        size: product.sizes[1] || product.sizes[0], 
        color: product.colors[0], 
        quantity: 1 
      }
    });
  }, [state.user, product, dispatch, navigate]);

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      onMouseEnter={() => { setHovered(true); setImgIdx(1); }}
      onMouseLeave={() => { setHovered(false); setImgIdx(0); }}
      className={`product-card ${hovered ? 'hovered' : ''}`}
      style={{
        background: 'var(--bg2)', borderRadius: 'var(--radius-lg)',
        overflow: 'hidden', cursor: 'pointer', position: 'relative',
        border: `1px solid ${hovered ? 'var(--border2)' : 'var(--border)'}`,
        transition: 'all var(--transition)',
        transform: hovered ? 'translateY(-4px)' : 'none',
        boxShadow: hovered ? 'var(--shadow-lg)' : 'none',
      }}
    >
      {/* Product Image */}
      <div className="product-card-media" style={{ position: 'relative', aspectRatio: '3/4', overflow: 'hidden' }}>
        <img
          src={product.images[imgIdx] || product.images[0]}
          alt={product.name}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'all 0.5s ease' }}
          onError={e => e.target.src = 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&q=80'}
        />
        
        {/* Hover Overlay */}
        <div style={{
          position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.2)',
          opacity: hovered ? 1 : 0, transition: 'opacity 0.3s'
        }} />

        {/* Badges */}
        <div className="card-badges" style={{ position: 'absolute', top: 10, left: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {product.badge && (
            <div className="badge-item" style={{
              background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8,
              padding: '4px 10px', fontSize: 11, fontWeight: 600,
              fontFamily: 'var(--font-mono)', color: 'var(--text)'
            }}>{product.badge}</div>
          )}
        </div>

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="discount-badge" style={{
            position: 'absolute', top: 10, right: 10,
            background: 'var(--accent)', color: '#0a0a0a',
            borderRadius: 8, padding: '4px 8px',
            fontSize: 11, fontWeight: 800, fontFamily: 'var(--font-mono)'
          }}>-{discount}%</div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={`wishlist-toggle ${inWishlist ? 'active' : ''}`}
          style={{
            position: 'absolute', bottom: 10, right: 10,
            width: 36, height: 36, borderRadius: '50%',
            background: inWishlist ? 'rgba(167,139,250,0.2)' : 'rgba(0,0,0,0.6)',
            border: `1px solid ${inWishlist ? 'var(--accent3)' : 'rgba(255,255,255,0.1)'}`,
            backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 16, transition: 'all 0.2s',
            zIndex: 10
          }}
        >{inWishlist ? '💜' : '🤍'}</button>

        {/* Quick Add Button */}
        <div className="quick-add-wrap" style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          transform: hovered ? 'translateY(0)' : 'translateY(100%)',
          transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
          padding: '12px', zIndex: 5
        }}>
          <button
            onClick={handleQuickAdd}
            className="btn btn-primary"
            style={{ width: '100%', borderRadius: 10, fontSize: 13 }}
          >Quick Add +</button>
        </div>
      </div>

      {/* Product Info */}
      <div className="product-card-info" style={{ padding: '14px 16px 16px' }}>
        <div style={{ display: 'flex', gap: 4, marginBottom: 8, flexWrap: 'wrap' }}>
          {product.tags.map(tag => (
            <span key={tag} className="tag-badge" style={{
              fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 700,
              padding: '2px 6px', borderRadius: 4, textTransform: 'uppercase',
              background: tag === 'new' ? 'rgba(200,255,0,0.1)' : tag === 'bestseller' ? 'rgba(255,107,53,0.1)' : 'rgba(167,139,250,0.1)',
              color: tag === 'new' ? 'var(--accent)' : tag === 'bestseller' ? 'var(--accent2)' : 'var(--accent3)',
            }}>{tag}</span>
          ))}
        </div>

        <h3 style={{ fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-display)', lineHeight: 1.4, marginBottom: 8, color: 'var(--text)' }}>
          {product.name}
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ fontSize: 16, fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text)' }}>
              ₹{product.price.toLocaleString()}
            </span>
            {product.originalPrice > product.price && (
              <span style={{ fontSize: 12, color: 'var(--text3)', textDecoration: 'line-through' }}>
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text2)' }}>
            <span style={{ color: 'var(--accent)' }}>★</span>
            <span style={{ fontWeight: 600 }}>{product.rating}</span>
            <span style={{ color: 'var(--text3)' }}>({product.reviews})</span>
          </div>
        </div>

        {/* Color Swatches */}
        <div style={{ display: 'flex', gap: 5, marginTop: 12 }}>
          {product.colors.slice(0, 4).map((color, idx) => (
            <div key={idx} style={{
              width: 12, height: 12, borderRadius: '50%', background: color,
              border: '1px solid rgba(255,255,255,0.2)',
              boxShadow: '0 0 0 1px rgba(0,0,0,0.2)'
            }} title={color} />
          ))}
          {product.colors.length > 4 && (
            <span style={{ fontSize: 10, color: 'var(--text3)', alignSelf: 'center', fontWeight: 600 }}>
              +{product.colors.length - 4}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
