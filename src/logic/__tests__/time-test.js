import { formatHM } from '../time';

describe('formatHM', () => {
  it('formats whole hours', () => expect(formatHM(840)).toBe('14:00'));
  it('pads single digits', () => expect(formatHM(65)).toBe('01:05'));
  it('handles midnight', () => expect(formatHM(0)).toBe('00:00'));
  it('wraps past 24h', () => expect(formatHM(24 * 60 + 30)).toBe('00:30'));
  it('rejects bad input', () => {
    expect(() => formatHM(-1)).toThrow();
    expect(() => formatHM(1.5)).toThrow();
  });
});
