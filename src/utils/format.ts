/** Persian number / currency formatting helpers. */

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toFaDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);
}

export function groupThousands(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
}

/** Formats an amount (in Toman) with Persian digits and unit. */
export function formatToman(value: number): string {
  return `${toFaDigits(groupThousands(value))} تومان`;
}

/** Compact currency for cards, e.g. ۱٫۲ م تومان. */
export function formatTomanCompact(value: number): string {
  if (value >= 1_000_000_000) {
    return `${toFaDigits((value / 1_000_000_000).toFixed(1))} میلیارد`;
  }
  if (value >= 1_000_000) {
    return `${toFaDigits((value / 1_000_000).toFixed(1))} م`;
  }
  if (value >= 1_000) {
    return `${toFaDigits(Math.round(value / 1_000))} هزار`;
  }
  return toFaDigits(groupThousands(value));
}

export function formatCount(value: number): string {
  return toFaDigits(value);
}
