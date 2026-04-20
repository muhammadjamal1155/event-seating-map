import { memo } from 'react';
import type { Seat } from '../types';
import { ShoppingCart, User, Info, CheckCircle2, Ticket } from 'lucide-react';

interface SummaryPanelProps {
  selectedSeats: Map<string, Seat>;
  hoveredSeat: Seat | null;
  totalCost: number;
}

const SummaryPanel = memo(({ selectedSeats, hoveredSeat, totalCost }: SummaryPanelProps) => {
  const selectedArray = Array.from(selectedSeats.values());

  return (
    <div className="glass" style={{
      position: 'absolute',
      top: '90px',
      right: '2rem',
      width: '340px',
      maxHeight: 'calc(100vh - 120px)',
      overflowY: 'auto',
      borderRadius: '20px',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem',
      zIndex: 40,
    }}>
      {/* Seat Details Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0, fontWeight: 700 }}>
          <Info size={16} /> Inspection
        </h2>
        
        <div style={{
          minHeight: '130px',
          background: 'rgba(0,0,0,0.3)',
          borderRadius: '16px',
          padding: '1.25rem',
          border: '1px solid var(--color-border)',
          transition: 'all 0.3s ease',
          boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.2)'
        }}>
          {hoveredSeat ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'monospace', lineHeight: 1 }}>{hoveredSeat.id}</div>
                  <div style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>Section A • Row 1</div>
                </div>
                <div style={{ 
                  padding: '4px 10px', 
                  borderRadius: '20px', 
                  fontSize: '0.75rem', 
                  fontWeight: 700, 
                  textTransform: 'uppercase',
                  backgroundColor: `var(--seat-${hoveredSeat.status})`,
                  color: hoveredSeat.status === 'available' || hoveredSeat.status === 'held' ? '#fff' : '#000',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                }}>
                  {hoveredSeat.status}
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px outset rgba(255,255,255,0.05)', paddingTop: '1rem', alignItems: 'center' }}>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Price Tier</span>
                <span style={{ fontWeight: 700, fontSize: '1.5rem', color: 'var(--seat-available)' }}>${hoveredSeat.priceTier}</span>
              </div>
            </div>
          ) : (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)', opacity: 0.6, gap: '0.75rem' }}>
              <User size={36} strokeWidth={1.5} />
              <p style={{ textAlign: 'center', fontSize: '0.9rem', lineHeight: 1.4 }}>Hover or focus a seat on the map<br/>to view details.</p>
            </div>
          )}
        </div>
      </div>

      {/* Cart Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0, justifyContent: 'space-between', fontWeight: 700 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             <ShoppingCart size={16} /> My Tickets
          </div>
          <span style={{ background: 'var(--color-primary)', color: '#fff', fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' }}>
            {selectedArray.length}/8
          </span>
        </h2>

        {selectedArray.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem', background: 'rgba(255,255,255,0.02)', border: '1px dashed var(--color-border)', borderRadius: '16px', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
            No seats selected yet.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {selectedArray.map(seat => (
              <div key={seat.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.875rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: '12px', transition: 'background 0.2s', cursor: 'default' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <CheckCircle2 size={18} color="var(--seat-selected)" />
                  <span style={{ fontWeight: 600, fontFamily: 'monospace', fontSize: '1.1rem' }}>{seat.id}</span>
                </div>
                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>${seat.priceTier}</span>
              </div>
            ))}
          </div>
        )}

        <div style={{ 
          marginTop: '0.5rem',
          background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(168,85,247,0.15))', 
          border: '1px solid var(--color-primary-glow)',
          borderRadius: '16px',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>Subtotal</span>
            <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-text)' }}>${totalCost}</span>
          </div>
          <button style={{
            width: '100%',
            padding: '1rem',
            background: 'linear-gradient(135deg, #38bdf8, #818cf8)',
            border: 'none',
            borderRadius: '12px',
            color: '#fff',
            fontWeight: 800,
            fontSize: '1.1rem',
            cursor: selectedArray.length > 0 ? 'pointer' : 'not-allowed',
            opacity: selectedArray.length > 0 ? 1 : 0.5,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'transform 0.1s, box-shadow 0.2s',
            boxShadow: selectedArray.length > 0 ? '0 8px 24px rgba(56, 189, 248, 0.4)' : 'none'
          }}
          disabled={selectedArray.length === 0}
          onMouseDown={(e) => {
            if(selectedArray.length > 0) e.currentTarget.style.transform = 'scale(0.97)';
          }}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <Ticket size={20} /> Checkout
          </button>
        </div>
      </div>
    </div>
  );
});

SummaryPanel.displayName = 'SummaryPanel';
export default SummaryPanel;
