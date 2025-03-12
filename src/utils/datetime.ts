import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import duration from "dayjs/plugin/duration";

import { DateOptions } from "@/types/datetime";

dayjs.extend(duration);
dayjs.extend(utc);
dayjs.extend(timezone);

export const DD_MM_YYYY = "dd/MM/yyyy";
export const YYYY_MM_DD = "YYYY-MM-DD";
export const DD_MM_YYYY_HH_MM = "dd/MM/yyyy HH:mm";
export const USER_TIMEZONE = "Asia/Bangkok";

export const calculateTimeLeft = (endDate: string): number => {
  const now = dayjs();
  const end = dayjs(endDate);
  const diff = end.diff(now, "second");
  return diff > 0 ? diff : 0;
};

export const genCountdownTime = (time: number) => {
  const dur = dayjs.duration(time * 1000);
  const hours = Math.floor(time / 3600)
    .toString()
    .padStart(2, "0");
  const minutes = dur.minutes().toString().padStart(2, "0");
  const seconds = dur.seconds().toString().padStart(2, "0");

  return {
    minutes,
    seconds,
    hours,
  };
};

export function getDateTimeFormat(date?: Date, options?: Partial<DateOptions>) {
  const _options = { format: YYYY_MM_DD, timezone: USER_TIMEZONE, ...options };
  return dayjs
    .tz(date ?? new Date(), _options?.timezone)
    .format(_options.format);
}
