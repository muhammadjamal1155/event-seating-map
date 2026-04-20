import { useState, useEffect, useCallback } from 'react';
import type { Seat } from '../types';

const STORAGE_KEY = 'selectedSeats';
const MAX_SEATS = 8;

export function useSelection() {
  const [selectedSeats, setSelectedSeats] = useState<Map<string, Seat>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Seat[];
        return new Map(parsed.map(s => [s.id, s]));
      }
    } catch (e) {
      console.error('Error loading selection', e);
    }
    return new Map();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(selectedSeats.values())));
    } catch (e) {
      console.error('Error saving selection', e);
    }
  }, [selectedSeats]);

  const [error, setError] = useState<string | null>(null);

  const toggleSeat = useCallback((seat: Seat) => {
    if (seat.status !== 'available') return;

    setSelectedSeats(prev => {
      const next = new Map(prev);
      if (next.has(seat.id)) {
        next.delete(seat.id);
        setError(null);
      } else {
        if (next.size >= MAX_SEATS) {
          setError(`Maximum selection reached: You can only select up to ${MAX_SEATS} seats.`);
          return prev;
        }
        next.set(seat.id, seat);
        setError(null);
      }
      return next;
    });
  }, []);

  // Clear error automatically after 3 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const totalCost = Array.from(selectedSeats.values()).reduce(
    (sum, seat) => sum + seat.priceTier, 
    0
  );

  return {
    selectedSeats,
    toggleSeat,
    totalCost,
    selectionCount: selectedSeats.size,
    maxReached: selectedSeats.size >= MAX_SEATS,
    error,
    clearError: () => setError(null)
  };
}
