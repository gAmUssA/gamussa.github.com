const free = 18;

export function forecast(rate: number, reserve: number) {
  if (![rate, reserve].every(value => Number.isInteger(value) && value >= 0 && value <= free)) {
    throw new RangeError("Use whole numbers between 0 and 18.");
  }
  const hourEnd = free - rate;
  if (reserve === free) return { duration: "Now", crossing: 0, hourEnd };
  if (rate === 0) return { duration: "Steady", crossing: null, hourEnd };

  const hours = (free - reserve) / rate;
  const total = Math.round(60 * hours);
  const h = Math.floor(total / 60);
  const m = total % 60;
  const duration = [h && h + " hr", m && m + " min"].filter(Boolean).join(" ");
  return { duration, crossing: hours <= 1 ? hours : null, hourEnd };
}
