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
