import { formatInTimeZone, fromZonedTime } from 'date-fns-tz'

import { SUPPORTED_TIMEZONES } from '../config/timezoneMapping'

export type UtcDateTimeInput = Date | string

export interface ConvertedTime {
  isoUtc: string
  targetTimeZone: string
  formattedDateTime: string
}

const DATETIME_LOCAL_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/

function assertSupportedTimezone(timeZone: string): void {
  if (!SUPPORTED_TIMEZONES.has(timeZone)) {
    throw new Error(`Unsupported timezone: ${timeZone}`)
  }
}

function parseUtcInput(utcDateTime: UtcDateTimeInput): Date {
  const utcDate = utcDateTime instanceof Date ? utcDateTime : new Date(utcDateTime)

  if (Number.isNaN(utcDate.getTime())) {
    throw new Error('Invalid UTC datetime input')
  }

  return utcDate
}

export function toUtcFromSourceDateTime(localDateTime: string, sourceTimeZone: string): Date {
  assertSupportedTimezone(sourceTimeZone)

  if (!DATETIME_LOCAL_PATTERN.test(localDateTime)) {
    throw new Error('Invalid local datetime format. Expected YYYY-MM-DDTHH:mm or YYYY-MM-DDTHH:mm:ss')
  }

  const normalizedLocalDateTime =
    localDateTime.length === 16 ? `${localDateTime}:00` : localDateTime
  const utcDate = fromZonedTime(normalizedLocalDateTime, sourceTimeZone)

  if (Number.isNaN(utcDate.getTime())) {
    throw new Error('Unable to convert source datetime to UTC')
  }

  return utcDate
}

export function convertUtcToTimeZone(
  utcDateTime: UtcDateTimeInput,
  targetTimeZone: string,
): ConvertedTime {
  assertSupportedTimezone(targetTimeZone)

  const utcDate = parseUtcInput(utcDateTime)

  return {
    isoUtc: utcDate.toISOString(),
    targetTimeZone,
    formattedDateTime: formatInTimeZone(
      utcDate,
      targetTimeZone,
      "yyyy-MM-dd HH:mm:ss 'GMT'XXX",
    ),
  }
}
