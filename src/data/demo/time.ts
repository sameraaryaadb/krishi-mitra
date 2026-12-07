import type { LanguageCode } from './types';

// Fixed demo anchor: 4 December 2026 in India Standard Time (UTC+05:30)
export const DEMO_REFERENCE_ISO = '2026-12-04T09:30:00+05:30';
export const DEMO_REFERENCE_DATE_ISO = '2026-12-04';
export const DEMO_REFERENCE_DISPLAY_EN = '4 Dec 2026';

const IST_TIMEZONE = 'Asia/Kolkata';

const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function toIstDateParts(iso: string): { year: number; month: number; day: number; hour: number; minute: number } {
  const dateObj = new Date(iso.includes('T') ? iso : `${iso}T00:00:00+05:30`);
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: IST_TIMEZONE,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(dateObj);
  const read = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? '0');
  return {
    year: read('year'),
    month: read('month'),
    day: read('day'),
    hour: read('hour'),
    minute: read('minute'),
  };
}

export function formatIstDate(iso: string): string {
  const { year, month, day } = toIstDateParts(iso);
  return `${day} ${MONTHS_SHORT[month - 1]} ${year}`;
}

export function formatIstDateTime(iso: string): string {
  const { year, month, day, hour, minute } = toIstDateParts(iso);
  const hh = String(hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');
  return `${day} ${MONTHS_SHORT[month - 1]} ${year}, ${hh}:${mm} IST`;
}

export function getDaysBetweenIst(fromIso: string, toIso: string = DEMO_REFERENCE_DATE_ISO): number {
  const from = toIstDateParts(fromIso);
  const to = toIstDateParts(toIso);
  const fromUtc = Date.UTC(from.year, from.month - 1, from.day);
  const toUtc = Date.UTC(to.year, to.month - 1, to.day);
  return Math.round((toUtc - fromUtc) / (1000 * 60 * 60 * 24));
}

export interface FreshnessResult {
  ageDays: number;
  formattedDate: string;
  relativeLabel: string;
  freshnessStatus: 'today' | 'recent' | 'older';
}

export function getDemoFreshness(iso: string, lang: LanguageCode = 'en'): FreshnessResult {
  const ageDays = getDaysBetweenIst(iso, DEMO_REFERENCE_DATE_ISO);
  const formattedDate = formatIstDate(iso);

  if (ageDays <= 0) {
    const todayLabel =
      lang === 'kn' ? 'ಇಂದು' : lang === 'hi' ? 'आज' : 'Today';
    return {
      ageDays: 0,
      formattedDate,
      relativeLabel: todayLabel,
      freshnessStatus: 'today',
    };
  }

  if (ageDays === 1) {
    const yesterdayLabel =
      lang === 'kn' ? '1 ದಿನದ ಹಿಂದೆ' : lang === 'hi' ? '1 दिन पहले' : '1 day ago';
    return {
      ageDays: 1,
      formattedDate,
      relativeLabel: yesterdayLabel,
      freshnessStatus: 'recent',
    };
  }

  const daysAgoLabel =
    lang === 'kn'
      ? `${ageDays} ದಿನಗಳ ಹಿಂದೆ`
      : lang === 'hi'
        ? `${ageDays} दिन पहले`
        : `${ageDays} days ago`;

  return {
    ageDays,
    formattedDate,
    relativeLabel: daysAgoLabel,
    freshnessStatus: ageDays <= 3 ? 'recent' : 'older',
  };
}

export function getDueLabel(dueDateIso: string, lang: LanguageCode = 'en'): string {
  const daysUntil = getDaysBetweenIst(DEMO_REFERENCE_DATE_ISO, dueDateIso);
  const formatted = formatIstDate(dueDateIso);
  if (daysUntil === 0) {
    return lang === 'kn' ? `ಇಂದು (${formatted})` : lang === 'hi' ? `आज (${formatted})` : `Today (${formatted})`;
  }
  if (daysUntil === 1) {
    return lang === 'kn' ? `ನಾಳೆ (${formatted})` : lang === 'hi' ? `कल (${formatted})` : `Tomorrow (${formatted})`;
  }
  if (daysUntil > 1) {
    return lang === 'kn'
      ? `${daysUntil} ದಿನಗಳಲ್ಲಿ (${formatted})`
      : lang === 'hi'
        ? `${daysUntil} दिनों में (${formatted})`
        : `In ${daysUntil} days (${formatted})`;
  }
  return formatted;
}
