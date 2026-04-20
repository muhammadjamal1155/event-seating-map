import { memo } from 'react';
import type { Seat as SeatType } from '../types';

interface SeatProps {
  seat: SeatType;
  isSelected: boolean;
  onSelect: (seat: SeatType) => void;
  onHover: (seat: SeatType | null) => void;
  isHeatmap: boolean;
}

const Seat = memo(({ seat, isSelected, onSelect, onHover, isHeatmap }: SeatProps) => {
  const { id, x, y, status, priceTier } = seat;
  
  const getFillColor = () => {
    if (isSelected) return 'var(--seat-selected)';
    if (isHeatmap) {
      if (priceTier >= 400) return '#ef4444'; // Red (Elite)
      if (priceTier >= 350) return '#f97316'; // Orange (Premium)
      if (priceTier >= 300) return '#eab308'; // Yellow (Standard)
      return '#d946ef'; // Magenta (Economy) - Distinct from Cyan
    }
    switch (status) {
      case 'available': return 'var(--seat-available)';
      case 'reserved': return 'var(--seat-reserved)';
      case 'sold': return 'var(--seat-sold)';
      case 'held': return 'var(--seat-held)';
      default: return '#ccc';
    }
  };

  const isInteractable = status === 'available';

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && isInteractable) {
      e.preventDefault();
      onSelect(seat);
    }
  };

  return (
    <circle 
      cx={x} 
      cy={y} 
      r={isSelected ? 16 : 10} 
      fill={getFillColor()} 
      stroke={isSelected ? '#fff' : 'rgba(0,0,0,0.3)'}
      strokeWidth={isSelected ? 4 : 1}
      style={{
        cursor: isInteractable ? 'pointer' : 'not-allowed',
        outline: 'none',
        transition: 'r 0.15s cubic-bezier(0.34, 1.56, 0.64, 1), fill 0.2s',
      }}
      onClick={() => isInteractable && onSelect(seat)}
      onMouseEnter={(e) => {
        if(isInteractable && !isSelected) e.currentTarget.setAttribute('r', '14');
        onHover(seat);
      }}
      onMouseLeave={(e) => {
        if(isInteractable && !isSelected) e.currentTarget.setAttribute('r', '10');
        onHover(null);
      }}
      onFocus={(e) => {
        if(isInteractable && !isSelected) e.currentTarget.setAttribute('r', '14');
        onHover(seat);
      }}
      onBlur={(e) => {
        if(isInteractable && !isSelected) e.currentTarget.setAttribute('r', '10');
        onHover(null);
      }}
      tabIndex={isInteractable ? 0 : -1}
      role="button"
      aria-label={`Seat ${id}, Status: ${status}`}
      onKeyDown={handleKeyDown}
    />
  );
});

Seat.displayName = 'Seat';
export default Seat;
