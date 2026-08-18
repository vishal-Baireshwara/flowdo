export function todayISO() {
  return toISO(new Date());
}

export function toISO(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d.toISOString().slice(0, 10);
}

export function addDays(iso, days) {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + days);
  return toISO(d);
}

export function isPast(iso) {
  return iso && iso < todayISO();
}

export function isToday(iso) {
  return iso === todayISO();
}

export function isTomorrow(iso) {
  return iso === addDays(todayISO(), 1);
}

export function formatFriendlyDate(iso) {
  if (!iso) return "";
  if (isToday(iso)) return "Today";
  if (isTomorrow(iso)) return "Tomorrow";
  if (isPast(iso)) return formatShort(iso) + " (overdue)";
  return formatShort(iso);
}

function formatShort(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

export function formatTime12(time) {
  if (!time) return "";
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
}

export function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function formatHeaderDate() {
  return new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function getMonthMatrix(year, month) {
  // month is 0-indexed. Returns array of weeks, each an array of {iso, inMonth}
  const first = new Date(year, month, 1);
  const startOffset = first.getDay(); // 0 = Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells = [];
  for (let i = startOffset - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    cells.push({ iso: toISO(new Date(year, month - 1, day)), inMonth: false });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ iso: toISO(new Date(year, month, day)), inMonth: true });
  }
  while (cells.length % 7 !== 0) {
    const day = cells.length - (startOffset + daysInMonth) + 1;
    cells.push({ iso: toISO(new Date(year, month + 1, day)), inMonth: false });
  }

  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}
