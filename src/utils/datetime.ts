import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
dayjs.extend(duration);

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

export const DD_MM_YYYY = "dd/MM/yyyy";
