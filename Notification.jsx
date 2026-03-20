import React from 'react';
import { useApp } from '../context/AppContext';

export function Notification() {
  const { state } = useApp();
  if (!state.notification) return null;

  const themes = {
    success: { bg: 'rgba(20, 42, 21, 0.8)', border: 'rgba(34, 197, 94, 0.3)', color: 'var(--green)', icon: '✨' },
    error: { bg: 'rgba(42, 20, 20, 0.8)', border: 'rgba(239, 68, 68, 0.3)', color: 'var(--red)', icon: '⚠️' },
    info: { bg: 'rgba(20, 20, 35, 0.8)', border: 'rgba(167, 139, 250, 0.3)', color: 'var(--accent3)', icon: 'ℹ️' },
  };
  
  const theme = themes[state.notification.type] || themes.info;

  return (
    <div className="notification-float" style={{
      position: 'fixed', bottom: 32, right: 32, zIndex: 99999,
      background: theme.bg, border: `1px solid ${theme.border}`, borderRadius: 20,
      padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 16,
      backdropFilter: 'blur(16px)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
      maxWidth: 360, minWidth: 280,
    }}>
      <div style={{ 
        width: 32, height: 32, borderRadius: 10, background: `${theme.color}20`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18
      }}>
        {theme.icon}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ color: '#fff', fontSize: 14, fontWeight: 700, lineHeight: 1.4 }}>{state.notification.msg}</p>
      </div>

      <style>{`
        .notification-float {
          animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes slideUp {
          from { transform: translateY(100px) scale(0.9); opacity: 0; }
          to { transform: translateY(0) scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
