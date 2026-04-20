import { memo } from 'react';
import type { Venue, Seat as SeatType } from '../types';
import Seat from './Seat';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { ZoomIn, ZoomOut, Maximize, Flame } from 'lucide-react';

interface SeatingMapProps {
  venue: Venue;
  selectedSeats: Map<string, SeatType>;
  onSeatSelect: (seat: SeatType) => void;
  onSeatHover: (seat: SeatType | null) => void;
  isHeatmap: boolean;
  onToggleHeatmap: () => void;
}

const SeatingMap = memo(({ venue, selectedSeats, onSeatSelect, onSeatHover, isHeatmap, onToggleHeatmap }: SeatingMapProps) => {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <TransformWrapper
        initialScale={1}
        minScale={1}
        maxScale={30}
        centerOnInit={true}
        wheel={{ step: 0.1 }}
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            {/* Map Controls */}
            <div className="glass" style={{
              position: 'absolute',
              bottom: '2rem',
              left: '2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              padding: '0.5rem',
              borderRadius: '12px',
              zIndex: 30
            }}>
              <button aria-label="Toggle Heatmap" onClick={onToggleHeatmap} style={{ ...controlBtnStyle, color: isHeatmap ? 'var(--seat-reserved)' : 'var(--color-text)' }} title="Price Heatmap Toggle"><Flame size={20} /></button>
              <div style={{ height: '1px', background: 'var(--color-border)', margin: '4px 0' }} />
              <button aria-label="Zoom In" onClick={() => zoomIn()} style={controlBtnStyle} title="Zoom In"><ZoomIn size={20} /></button>
              <button aria-label="Zoom Out" onClick={() => zoomOut()} style={controlBtnStyle} title="Zoom Out"><ZoomOut size={20} /></button>
              <button aria-label="Reset Bounds" onClick={() => resetTransform()} style={controlBtnStyle} title="Reset"><Maximize size={20} /></button>
            </div>

            <TransformComponent wrapperStyle={{ width: '100%', height: '100%' }}>
              <svg
                width="100%"
                height="100%"
                viewBox={`0 0 ${venue.map.width} ${venue.map.height}`}
                style={{ overflow: 'visible', margin: 'auto' }}
                aria-label={`Seating map for ${venue.name}`}
              >
                {/* Map Sections and Seats (100% Data Driven, No Hardcoded Graphic Elements) */}
                {venue.sections.map((section) => (
                  <g
                    key={section.id}
                    transform={`translate(${section.transform.x}, ${section.transform.y}) scale(${section.transform.scale})`}
                  >
                    {/* Render Section Label precisely near the first bounding node for context */}
                    {section.rows[0]?.seats[0] && (
                      <text 
                        x={(section.rows[0].seats[0].x) - 10} 
                        y={(section.rows[0].seats[0].y) - 40} 
                        fill="var(--color-text)" 
                        fontSize="24" 
                        fontWeight="700" 
                        opacity="0.8"
                      >
                        {section.label}
                      </text>
                    )}
                    
                    {section.rows.map((row) => (
                       <g key={row.index}>
                          {row.seats.map((seat) => (
                            <Seat
                              key={seat.id}
                              seat={seat}
                              isSelected={selectedSeats.has(seat.id)}
                              onSelect={onSeatSelect}
                              onHover={onSeatHover}
                              isHeatmap={isHeatmap}
                            />
                          ))}
                       </g>
                    ))}
                  </g>
                ))}
              </svg>
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
});

SeatingMap.displayName = 'SeatingMap';

const controlBtnStyle = {
  background: 'transparent',
  border: 'none',
  color: 'var(--color-text)',
  cursor: 'pointer',
  padding: '0.5rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '8px',
  transition: 'all 0.2s ease',
};

export default SeatingMap;
