import { useState, useEffect } from 'react';
import type { Venue, Seat } from './types';
import SeatingMap from './components/SeatingMap';
import SummaryPanel from './components/SummaryPanel';
import Toast from './components/Toast';
import { useSelection } from './hooks/useSelection';
import { Ticket, MapPin } from 'lucide-react';
import './index.css'; 

function App() {
  const [venue, setVenue] = useState<Venue | null>(null);
  const [hoveredSeat, setHoveredSeat] = useState<Seat | null>(null);
  const [isHeatmap, setIsHeatmap] = useState(false);
  const { selectedSeats, toggleSeat, totalCost, error, clearError } = useSelection();

  useEffect(() => {
    fetch('/venue.json')
      .then(res => res.json())
      .then(data => setVenue(data))
      .catch(err => console.error('Failed to load venue', err));
  }, []);

  if (!venue) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-bg)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div className="loader" style={{ width: 40, height: 40, border: '3px solid var(--color-border)', borderTopColor: 'var(--seat-selected)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          <p style={{ color: 'var(--color-text-muted)' }}>Loading arena data...</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }} className="bg-grid">
      {/* Header */}
      <header className="glass" style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        padding: '0 2rem',
        zIndex: 50,
        justifyContent: 'space-between',
        borderTop: 'none', borderLeft: 'none', borderRight: 'none'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #38bdf8, #818cf8)', padding: '0.5rem', borderRadius: '8px' }}>
            <Ticket size={24} color="#fff" />
          </div>
          <h1 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>
            SeatGem
          </h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text)', fontSize: '0.9rem', fontWeight: 600, background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '24px' }}>
          <MapPin size={16} color="var(--seat-selected)" />
          {venue.name}
        </div>
      </header>

      {/* Main Map Area */}
      <main style={{ width: '100%', height: '100%', paddingTop: '70px' }}>
        <SeatingMap 
          venue={venue} 
          selectedSeats={selectedSeats} 
          onSeatSelect={toggleSeat} 
          onSeatHover={setHoveredSeat} 
          isHeatmap={isHeatmap}
          onToggleHeatmap={() => setIsHeatmap(!isHeatmap)}
        />
      </main>

      {/* Floating Panel */}
      <SummaryPanel 
        selectedSeats={selectedSeats} 
        hoveredSeat={hoveredSeat} 
        totalCost={totalCost} 
      />

      {/* Notifications */}
      <Toast message={error} onClose={clearError} />
    </div>
  );
}

export default App;
