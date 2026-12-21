import { daysUntil, formatIsoDate, isIsoDate } from '@utils/date.util';

describe('date.util', () => {
  it('counts calendar days whatever the time of day', () => {
    const lateEvening: Date = new Date(2026, 11, 21, 23, 59);

    expect(daysUntil('2026-12-21', lateEvening)).toBe(0);
    expect(daysUntil('2026-12-22', lateEvening)).toBe(1);
    expect(daysUntil('2026-12-20', new Date(2026, 11, 21, 0, 1))).toBe(-1);
    expect(daysUntil('2027-06-30', lateEvening)).toBe(191);
  });

  it('rejects dates that do not exist', () => {
    expect(isIsoDate('2027-02-28')).toBe(true);
    expect(isIsoDate('2027-02-30')).toBe(false);
    expect(isIsoDate('30/06/2027')).toBe(false);
    expect(daysUntil('soon')).toBeNull();
  });

  it('formats a date for display', () => {
    expect(formatIsoDate('2027-06-30')).toBe('30 Jun 2027');
  });
});
