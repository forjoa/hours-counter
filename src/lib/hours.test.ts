import { describe, expect, it } from 'vitest'
import { parseDay, shiftHours, totalHours } from './hours'

describe('shiftHours', () => {
  it('measures a daytime shift', () => {
    expect(shiftHours('09:00', '17:30')).toBe(8.5)
  })

  it('counts a shift that crosses midnight instead of going negative', () => {
    expect(shiftHours('22:00', '06:00')).toBe(8)
    expect(shiftHours('23:45', '00:15')).toBe(0.5)
  })

  it('accepts seconds and treats equal times as zero', () => {
    expect(shiftHours('08:00:00', '12:15:00')).toBe(4.25)
    expect(shiftHours('10:00', '10:00')).toBe(0)
  })

  it('ignores malformed times instead of returning NaN', () => {
    expect(shiftHours('', '10:00')).toBe(0)
  })
})

describe('totalHours', () => {
  it('adds day and night shifts', () => {
    expect(
      totalHours([
        { starttime: '09:00', endtime: '14:00' },
        { starttime: '22:00', endtime: '06:00' },
      ]),
    ).toBe(13)
  })

  it('is zero for no shifts', () => {
    expect(totalHours([])).toBe(0)
  })
})

describe('parseDay', () => {
  it('keeps the calendar day in any timezone', () => {
    const date = parseDay('2026-12-04')
    expect([date.getFullYear(), date.getMonth(), date.getDate(), date.getDay()]).toEqual([2026, 11, 4, 5])
  })

  it('accepts a full timestamp', () => {
    expect(parseDay('2026-03-01T10:00:00').getDate()).toBe(1)
  })
})
