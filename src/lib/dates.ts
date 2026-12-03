// Date helpers for event dates stored as 'YYYY-MM-DD' strings
// Dates are parsed as *local* calendar days 
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function parseDay(date: string): Date {
	const [y, m, d] = date.split('-').map(Number);
	return new Date(y, m - 1, d);
}

// Today's date as 'YYYY-MM-DD' in local time
export function todayString(now = new Date()): string {
	const pad = (n: number) => String(n).padStart(2, '0');
	return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// Whole days from today until the date (0 = today, negative = past)
export function daysUntil(date: string, now = new Date()): number {
	const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	return Math.round((parseDay(date).getTime() - today.getTime()) / MS_PER_DAY);
}

// Countdown badge text: 'Today', 'D-1', 'D-14', or 'D+3'?
export function countdownLabel(date: string, now = new Date()): string {
	const days = daysUntil(date, now);
	if (days === 0) return 'Today';
	return days > 0 ? `D-${days}` : `D+${-days}`;
}

// 'Sun, Nov 29, 2026'
export function formatLongDate(date: string): string {
	return parseDay(date).toLocaleDateString('en-US', {
		weekday: 'short',
		month: 'short',
		day: 'numeric',
		year: 'numeric'
	});
}

// 'Mon, Nov 30'
export function formatShortDate(date: string): string {
	return parseDay(date).toLocaleDateString('en-US', {
		weekday: 'short',
		month: 'short',
		day: 'numeric'
	});
}

// 'Nov 29'
export function formatMonthDay(date: string): string {
	return parseDay(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// '21:00' -> '9:00 PM' 
export function formatTime(time: string): string {
	if (!time) return '';
	const [h, m] = time.split(':').map(Number);
	return new Date(2000, 0, 1, h, m).toLocaleTimeString('en-US', {
		hour: 'numeric',
		minute: '2-digit'
	});
}
