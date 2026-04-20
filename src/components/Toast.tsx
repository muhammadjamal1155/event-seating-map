import { memo } from 'react';
import { AlertCircle, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

const Toast = memo(({ message, onClose }: ToastProps) => {
  if (!message) return null;

  return (
    <div 
      className="glass"
      style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        padding: '1rem 1.5rem',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        zIndex: 1000,
        minWidth: '320px',
        border: '1px solid rgba(239, 68, 68, 0.4)', // Subtle red border
        animation: 'slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
      }}
    >
      <div style={{ 
        background: 'rgba(239, 68, 68, 0.2)', 
        padding: '0.5rem', 
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ef4444'
      }}>
        <AlertCircle size={20} />
      </div>
      
      <div style={{ flex: 1, fontSize: '0.9rem', color: '#fff', fontWeight: 500 }}>
        {message}
      </div>

      <button 
        onClick={onClose}
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--color-text-muted)',
          cursor: 'pointer',
          padding: '4px',
          borderRadius: '50%',
          display: 'flex',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
      >
        <X size={16} />
      </button>

      <style>{`
        @keyframes slideUp {
          from { transform: translate(-50%, 20px); opacity: 0; }
          to { transform: translate(-50%, 0); opacity: 1; }
        }
      `}</style>
    </div>
  );
});

Toast.displayName = 'Toast';
export default Toast;
