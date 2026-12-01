/**
 * Common IANA timezone identifiers.
 */
export const TIMEZONE_MAP = {
  /** Coordinated Universal Time */
  UTC: 'UTC',
  /** US Pacific — Los Angeles (PST/PDT) */
  AMERICA_LOS_ANGELES: 'America/Los_Angeles',
  /** US Eastern — New York (EST/EDT) */
  AMERICA_NEW_YORK: 'America/New_York',
  /** China — Shanghai (CST) */
  ASIA_SHANGHAI: 'Asia/Shanghai',
} as const;

export type TimezoneMapId = (typeof TIMEZONE_MAP)[keyof typeof TIMEZONE_MAP];
