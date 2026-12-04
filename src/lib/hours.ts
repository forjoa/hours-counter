/** Minutes since midnight for an "HH:MM" (or "HH:MM:SS") time */
function toMinutes(time: string): number {
  const match = /^(\d{1,2}):(\d{2})/.exec(time ?? '')
  if (!match) return Number.NaN
  return Number(match[1]) * 60 + Number(match[2])
}

/**
 * Length of a shift in hours. A shift whose end is earlier than its start crosses
 * midnight (22:00 → 06:00 is 8 hours), instead of counting as negative time.
 */
export function shiftHours(starttime: string, endtime: string): number {
  const start = toMinutes(starttime)
  const end = toMinutes(endtime)
  if (Number.isNaN(start) || Number.isNaN(end)) return 0
  const minutes = end >= start ? end - start : end + 24 * 60 - start
  return minutes / 60
}

/** Total hours of a list of shifts */
export function totalHours(shifts: { starttime: string; endtime: string }[]): number {
  return shifts.reduce((total, shift) => total + shiftHours(shift.starttime, shift.endtime), 0)
}

/**
 * A "YYYY-MM-DD" day as a local date. `new Date('2026-12-04')` is midnight UTC, which is
 * still the previous day in timezones west of UTC.
 */
export function parseDay(day: string): Date {
  const [year, month, date] = day.slice(0, 10).split('-').map(Number)
  return new Date(year, month - 1, date)
}
