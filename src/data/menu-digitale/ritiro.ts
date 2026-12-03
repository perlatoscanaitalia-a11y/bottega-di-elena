const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

export function florenceNow(now = new Date()) {
  const parts = Object.fromEntries(clock.formatToParts(now).map(({type,value}) => [type,value]));
  return {date: `${parts.year}-${parts.month}-${parts.day}`, minutes: Number(parts.hour)*60+Number(parts.minute)};
}

export function pickupTimes(date: string, now = new Date()): string[] {
  const today = florenceNow(now);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today.date) return [];
  const selected = new Date(`${date}T12:00:00Z`);
  if (!Number.isFinite(selected.getTime()) || selected.toISOString().slice(0,10) !== date) return [];
  // Pickup windows are independent of the shop's opening hours; endpoints are included.
  const weekday = selected.getUTCDay();
  const ranges = weekday === 0 ? [] : weekday === 6
    ? [[9*60, 13*60+30]]
    : [[7*60+30, 14*60], [16*60+15, 19*60+30]];
  const times: string[] = [];
  for (const [opens,closes] of ranges) {
    for (let minutes=opens; minutes<=closes; minutes+=15) {
      if (date === today.date && minutes <= today.minutes) continue;
      times.push(`${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`);
    }
  }
  return times;
}
