import { describe, expect, it } from 'vitest'

import { convertUtcToTimeZone, toUtcFromSourceDateTime } from '../src/utils/timezoneConversion'

describe('convertUtcToTimeZone', () => {
  it('converts UTC datetime to Asia/Dhaka correctly', () => {
    const result = convertUtcToTimeZone('2026-01-15T12:00:00.000Z', 'Asia/Dhaka')

    expect(result.isoUtc).toBe('2026-01-15T12:00:00.000Z')
    expect(result.targetTimeZone).toBe('Asia/Dhaka')
    expect(result.formattedDateTime).toBe('2026-01-15 18:00:00 GMT+06:00')
  })

  it('handles DST transitions for Europe/Oslo', () => {
    const result = convertUtcToTimeZone('2024-03-31T01:30:00.000Z', 'Europe/Oslo')

    expect(result.formattedDateTime).toBe('2024-03-31 03:30:00 GMT+02:00')
  })

  it('accepts Date instance as UTC input', () => {
    const result = convertUtcToTimeZone(new Date('2026-08-10T09:15:00.000Z'), 'Asia/Tokyo')

    expect(result.formattedDateTime).toBe('2026-08-10 18:15:00 GMT+09:00')
  })

  it('throws error for unsupported timezone', () => {
    expect(() => convertUtcToTimeZone('2026-01-15T12:00:00.000Z', 'Asia/Invalid')).toThrow(
      'Unsupported timezone: Asia/Invalid',
    )
  })

  it('throws error for invalid UTC input', () => {
    expect(() => convertUtcToTimeZone('not-a-utc-date', 'Asia/Dhaka')).toThrow(
      'Invalid UTC datetime input',
    )
  })
})

describe('toUtcFromSourceDateTime', () => {
  it('normalizes a source local date-time into UTC', () => {
    const utcDate = toUtcFromSourceDateTime('2026-01-15T18:00', 'Asia/Dhaka')

    expect(utcDate.toISOString()).toBe('2026-01-15T12:00:00.000Z')
  })

  it('throws for malformed local datetime input', () => {
    expect(() => toUtcFromSourceDateTime('2026/01/15 18:00', 'Asia/Dhaka')).toThrow(
      'Invalid local datetime format. Expected YYYY-MM-DDTHH:mm or YYYY-MM-DDTHH:mm:ss',
    )
  })
})
