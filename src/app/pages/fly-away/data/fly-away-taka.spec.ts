import { FlyAwayInfo, FlyAwayItem } from '@models/fly-away.models';
import { takaAmounts } from '@pages/fly-away/data/fly-away-taka';
import { FLY_AWAY_UNIVERSITIES } from '@pages/fly-away/data/fly-away-universities';

describe('takaAmounts', () => {
  it('converts each currency, and reads a plain $ by country', () => {
    expect(takaAmounts('$10,000 a year', 'Canada')).toBe('$10,000 ≈ Tk 8.69 lakh');
    expect(takaAmounts('$10,000 a year', 'USA')).toBe('$10,000 ≈ Tk 12.5 lakh');
    expect(takaAmounts('A$200,000, in total', 'Australia')).toBe('A$200,000 ≈ Tk 1.63 crore');
    expect(takaAmounts('€439.85.', 'Germany')).toBe('€439.85 ≈ Tk 58,700');
    expect(takaAmounts('SEK 12,000 a month', 'Sweden')).toBe('SEK 12,000 ≈ Tk 1.43 lakh');
  });

  it('lists several amounts once each', () => {
    expect(takaAmounts('$100 to $200, then $100', 'USA')).toBe('$100 ≈ Tk 12,500\n$200 ≈ Tk 25,000');
  });

  it('skips text without an amount and a $ it cannot place', () => {
    expect(takaAmounts('20% off tuition in 2027', 'Australia')).toBeNull();
    expect(takaAmounts('$100', 'Singapore')).toBeNull();
    expect(takaAmounts('S$100', 'USA')).toBeNull();
    expect(takaAmounts(null, null)).toBeNull();
  });

  it('gives every built-in university a first-year total in taka', () => {
    for (const { name, country, info } of FLY_AWAY_UNIVERSITIES as ReadonlyArray<FlyAwayItem>) {
      const total: FlyAwayInfo | undefined = info.find((entry: FlyAwayInfo) => entry.title === 'First year in all');
      expect(takaAmounts(total?.text ?? null, country), name).toContain('Tk');
    }
  });
});
