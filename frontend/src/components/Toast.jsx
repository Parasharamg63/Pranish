import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 size={18} className="text-emerald-500" style={{ color: '#10b981' }} />,
    error: <AlertCircle size={18} className="text-rose-500" style={{ color: '#f43f5e' }} />,
    info: <Info size={18} className="text-blue-500" style={{ color: '#3b82f6' }} />
  };

  return (
    <div className="toast-container" style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      pointerEvents: 'none'
    }}>
      <div className="toast-box glass-card" style={{
        pointerEvents: 'auto',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 18px',
        minWidth: '280px',
        maxWidth: '420px',
        borderRadius: '12px',
        boxShadow: 'var(--shadow-lg)',
        borderLeft: `4px solid ${toast.type === 'error' ? 'var(--danger)' : toast.type === 'info' ? 'var(--info)' : 'var(--success)'}`,
        animation: 'slideUpFade 0.3s ease forwards'
      }}>
        {icons[toast.type] || icons.success}
        <div style={{ flex: 1, fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>
          {toast.message}
        </div>
        <button
          onClick={onClose}
          style={{
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            padding: '4px'
          }}
          title="Dismiss"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
