import jalaali from 'jalaali-js';
import { toFaDigits } from './format';

const FA_MONTHS = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند',
];

const FA_WEEKDAYS = [
  'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه',
];

export interface JalaliDate {
  jy: number;
  jm: number;
  jd: number;
}

export function toJalali(date: Date): JalaliDate {
  const { jy, jm, jd } = jalaali.toJalaali(
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate(),
  );
  return { jy, jm, jd };
}

/** e.g. "۲۸ خرداد ۱۴۰۵". */
export function formatJalaliLong(date: Date): string {
  const { jy, jm, jd } = toJalali(date);
  return `${toFaDigits(jd)} ${FA_MONTHS[jm - 1]} ${toFaDigits(jy)}`;
}

/** e.g. "پنجشنبه ۲۸ خرداد ۱۴۰۵". */
export function formatJalaliWithWeekday(date: Date): string {
  return `${FA_WEEKDAYS[date.getDay()]} ${formatJalaliLong(date)}`;
}

/** e.g. "۱۴۰۵/۰۳/۲۸". */
export function formatJalaliShort(date: Date): string {
  const { jy, jm, jd } = toJalali(date);
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  return toFaDigits(`${jy}/${pad(jm)}/${pad(jd)}`);
}

/** e.g. "۰۹:۳۰". */
export function formatTime(date: Date): string {
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  return toFaDigits(`${pad(date.getHours())}:${pad(date.getMinutes())}`);
}

export function isSameJalaliDay(a: Date, b: Date): boolean {
  const ja = toJalali(a);
  const jb = toJalali(b);
  return ja.jy === jb.jy && ja.jm === jb.jm && ja.jd === jb.jd;
}
