const ADDIS_TIME_ZONE = "Africa/Addis_Ababa";

const formatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: ADDIS_TIME_ZONE,
});

/**
 * Formats an event date and time in Addis Ababa time, for example "Friday, Nov 20, 7:30 PM".
 * The string is built from its parts so it is identical on every server and browser.
 */
export function formatDate(date: Date): string {
  if (Number.isNaN(date.getTime())) {
    return "Date to be announced";
  }

  const parts = Object.fromEntries(
    formatter.formatToParts(date).map((part) => [part.type, part.value]),
  ) as Record<string, string | undefined>;

  const day = `${parts.weekday}, ${parts.month} ${parts.day}`;
  const time = `${parts.hour}:${parts.minute} ${parts.dayPeriod}`;

  return `${day}, ${time}`;
}

const dayFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  weekday: "short",
  timeZone: ADDIS_TIME_ZONE,
});

/** The date in pieces for a poster, for example { day: "20", month: "Nov", weekday: "Fri" }, in Addis Ababa time. */
export function posterDate(date: Date): { day: string; month: string; weekday: string } {
  const parts = Object.fromEntries(dayFormatter.formatToParts(date).map((part) => [part.type, part.value]));
  return { day: parts.day ?? "", month: parts.month ?? "", weekday: parts.weekday ?? "" };
}

/** Calendar day in Addis Ababa as "2026-11-20", which also sorts by date. */
export function addisDay(date: Date): string {
  return date.toLocaleDateString("sv-SE", { timeZone: ADDIS_TIME_ZONE });
}
