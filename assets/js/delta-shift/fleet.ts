const minutesPerNight = 8 * 60;
const telegramLimit = 32;

export function estimateNight(macs: number) {
  if (!Number.isInteger(macs) || macs < 1 || macs > 128) {
    throw new RangeError("Choose a fleet of 1 to 128 Macs.");
  }

  return {
    readings: macs * minutesPerNight,
    fleet: macs === 1 ? "1 Mac" : macs + " Macs",
    roster: macs <= telegramLimit
      ? "One Telegram roster can cover the whole fleet."
      : "One Telegram roster can cover " + telegramLimit + " of these " + macs + " Macs.",
  };
}
