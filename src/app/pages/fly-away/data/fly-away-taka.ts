/** Day of the exchange rates below, as `YYYY-MM-DD`. */
export const TAKA_RATES_DATE: string = '2026-12-24';

/** Page the rates come from. */
export const TAKA_RATES_LINK: string = 'https://www.bb.org.bd/en/index.php/econdata/exchangerate';

/**
 * Taka for one unit of each currency: the middle of Bangladesh Bank's buying and
 * selling rate. To refresh the amounts, change these and `TAKA_RATES_DATE`.
 */
const TAKA_RATES = { CAD: 86.94, AUD: 81.27, EUR: 133.36, USD: 124.92, SEK: 11.89 } as const;

/** What a plain `$` means in the entries of each country. */
const DOLLARS: Readonly<Record<string, number | undefined>> = {
  Canada: TAKA_RATES.CAD,
  Australia: TAKA_RATES.AUD,
  USA: TAKA_RATES.USD
};

/** An amount such as `$8,785`, `A$42,980`, `€439.85` or `SEK 12,000`. */
const AMOUNT: RegExp = /(?<![A-Za-z])(A\$|\$|€|SEK )(\d+(?:,\d{3})*(?:\.\d+)?)/g;

/**
 * Writes an amount the way it is said in Bangladesh, to three digits.
 *
 * @param taka - Amount in taka
 * @returns Text such as "Tk 1,560", "Tk 7.64 lakh" or "Tk 1.2 crore"
 */
function formatTaka(taka: number): string {
  const [size, unit]: [number, string] = taka >= 1e7 ? [1e7, ' crore'] : taka >= 1e5 ? [1e5, ' lakh'] : [1, ''];
  return `Tk ${(taka / size).toLocaleString('en-IN', { maximumSignificantDigits: 3 })}${unit}`;
}

/**
 * Converts every foreign amount in a text to taka.
 *
 * @param text - Text that may hold amounts
 * @param country - Country of the entry, which decides what a plain `$` is
 * @returns Such as "$8,785 ≈ Tk 7.64 lakh", one amount per line, or null when there is nothing to convert
 */
export function takaAmounts(text: string | null, country: string | null): string | null {
  const amounts: Array<string> = [...(text ?? '').matchAll(AMOUNT)].flatMap(([amount, currency, digits]: RegExpExecArray) => {
    const rate: number | undefined = currency === 'A$' ? TAKA_RATES.AUD
      : currency === '€' ? TAKA_RATES.EUR
        : currency === 'SEK ' ? TAKA_RATES.SEK
          : DOLLARS[country ?? ''];
    return rate ? [`${amount} ≈ ${formatTaka(Number(digits.replaceAll(',', '')) * rate)}`] : [];
  });
  return [...new Set(amounts)].join('\n') || null;
}
