import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useSelection } from './useSelection';
import type { Seat } from '../types';

const mockSeat: Seat = {
  id: 'A-1-01',
  col: 1,
  x: 50,
  y: 40,
  priceTier: 1,
  status: 'available'
};

const mockReservedSeat: Seat = {
  id: 'A-1-02',
  col: 2,
  x: 80,
  y: 40,
  priceTier: 1,
  status: 'reserved'
};

describe('useSelection hook', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('selects an available seat', () => {
    const { result } = renderHook(() => useSelection());
    act(() => {
      result.current.toggleSeat(mockSeat);
    });
    expect(result.current.selectedSeats.has('A-1-01')).toBe(true);
    expect(result.current.totalCost).toBe(1);
    expect(result.current.selectionCount).toBe(1);
  });

  it('does not select a reserved seat', () => {
    const { result } = renderHook(() => useSelection());
    act(() => {
      result.current.toggleSeat(mockReservedSeat);
    });
    expect(result.current.selectionCount).toBe(0);
  });

  it('prevents selecting more than 8 seats', () => {
    const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const { result } = renderHook(() => useSelection());
    
    act(() => {
      for (let i = 1; i <= 9; i++) {
        result.current.toggleSeat({
          ...mockSeat,
          id: `A-1-0${i}`,
        });
      }
    });

    expect(result.current.selectionCount).toBe(8);
    expect(alertMock).toHaveBeenCalledWith('You can only select up to 8 seats.');
  });

  it('persists selection to localStorage', () => {
    const { result } = renderHook(() => useSelection());
    act(() => {
      result.current.toggleSeat(mockSeat);
    });
    const stored = localStorage.getItem('selectedSeats');
    expect(stored).not.toBeNull();
    const parsed = JSON.parse(stored!);
    expect(parsed[0].id).toBe('A-1-01');
  });

  it('loads selection from localStorage initially', () => {
    localStorage.setItem('selectedSeats', JSON.stringify([mockSeat]));
    const { result } = renderHook(() => useSelection());
    expect(result.current.selectionCount).toBe(1);
    expect(result.current.selectedSeats.has('A-1-01')).toBe(true);
  });
});
