export const COUNTRY_TIMEZONE_MAP = {
  Norway: 'Europe/Oslo',
  Bangladesh: 'Asia/Dhaka',
  Japan: 'Asia/Tokyo',
  'United Kingdom': 'Europe/London',
  'United States (New York)': 'America/New_York',
} as const

export type SupportedCountry = keyof typeof COUNTRY_TIMEZONE_MAP

export const SUPPORTED_TIMEZONES = new Set<string>(Object.values(COUNTRY_TIMEZONE_MAP))
