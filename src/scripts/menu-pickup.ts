import { florenceNow, pickupTimes } from '../data/menu-digitale/ritiro';

export function bindPickup(order: HTMLElement) {
  const fields = order.querySelector<HTMLElement>('[data-pickup-fields]');
  if (!fields) return null;
  const date = fields.querySelector<HTMLInputElement>('[data-pickup-date]')!;
  const time = fields.querySelector<HTMLSelectElement>('[data-pickup-time]')!;
  const availability = order.querySelector<HTMLElement>('[data-pickup-availability]')!;
  const placeholder = time.options[0].textContent!;
  const dateLabel = date.labels![0].querySelector('span')!.textContent!;
  const timeLabel = time.labels![0].querySelector('span')!.textContent!;
  const locale = order.dataset.language === 'zh' ? 'zh-Hans' : order.dataset.language;
  const formatDay = new Intl.DateTimeFormat(locale, {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
  function refresh() {
    date.min = florenceNow().date;
    const available = pickupTimes(date.value);
    const previous = time.value;
    time.replaceChildren(new Option(placeholder,''), ...available.map(slot=>new Option(slot,slot)));
    time.value = available.includes(previous) ? previous : '';
    time.disabled = available.length === 0;
    availability.hidden = !date.value || available.length > 0;
    date.setCustomValidity(availability.hidden ? '' : availability.textContent!);
  }
  fields.hidden = false;
  date.addEventListener('input',refresh);
  date.addEventListener('change',refresh);
  refresh();
  return {
    refresh,
    get ready() { return Boolean(date.value && date.validity.valid && time.value && pickupTimes(date.value).includes(time.value)); },
    appendTo(message: string) {
      const lines = message.split('\n');
      const selectedDate = date.value ? formatDay.format(new Date(`${date.value}T12:00:00Z`)) : '—';
      lines.splice(3,0,`${dateLabel}: ${selectedDate}`,`${timeLabel}: ${time.value || '—'}`);
      return lines.join('\n');
    },
    reportValidity() {
      const input = date.validity.valid ? time : date;
      input.reportValidity(); input.focus();
    },
  };
}
