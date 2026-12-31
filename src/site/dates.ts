const month = new Intl.DateTimeFormat('en-GB', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "2017-04" as "Apr 2017". */
export const monthYear = (date: string) => month.format(new Date(`${date}-01T00:00:00Z`));

/** Months since the year 0, for measuring between two dates such as "2017-04". */
export function months(date: string) {
  const [y, m] = date.split('-').map(Number);
  return y * 12 + m - 1;
}
