import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useMediaQuery } from '../hooks/useMediaQuery';

describe('useMediaQuery', () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
  });

  it('reads the initial match and reacts to media-query changes', () => {
    let matches = false;
    const listeners = new Set();

    window.matchMedia = vi.fn().mockImplementation((query) => ({
      get matches() {
        return matches;
      },
      media: query,
      addEventListener: (_event, listener) => listeners.add(listener),
      removeEventListener: (_event, listener) => listeners.delete(listener),
    }));

    const { result, unmount } = renderHook(() =>
      useMediaQuery('(min-width: 768px)')
    );

    expect(result.current).toBe(false);

    act(() => {
      matches = true;
      listeners.forEach((listener) => listener({ matches: true }));
    });

    expect(result.current).toBe(true);
    unmount();
    expect(listeners.size).toBe(0);
  });
});
