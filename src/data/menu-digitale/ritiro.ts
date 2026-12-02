import { site } from '../site';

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
  const weekday = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][selected.getUTCDay()];
  const ranges = site.hours.find(entry => entry.days.includes(weekday))?.ranges ?? [];
  const times: string[] = [];
  const minutesOf = (time: string) => Number(time.slice(0,2))*60+Number(time.slice(3,5));
  for (const range of ranges) {
    for (let minutes=minutesOf(range.opens); minutes<minutesOf(range.closes); minutes+=15) {
      if (date === today.date && minutes <= today.minutes) continue;
      times.push(`${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`);
    }
  }
  return times;
}
