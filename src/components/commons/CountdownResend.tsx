"use client";

import { useEffect, useState } from "react";
import { Button } from "../ui/Button";

interface Props {
  onResend: () => void;
  initialSeconds?: number;
}

const formatTime = (secs: number) => {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
};

export const CountdownResend = (props: Props) => {
  const { onResend, initialSeconds = 120 } = props;

  const [seconds, setSeconds] = useState(initialSeconds);
  const [isCounting, setIsCounting] = useState(true);

  useEffect(() => {
    if (!isCounting) return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsCounting(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isCounting]);

  const handleResend = () => {
    onResend();
    setSeconds(initialSeconds);
    setIsCounting(true);
  };

  return (
    <div className="text-base text-neutral-600">
      {isCounting ? (
        <p>
          Bạn có thể gửi lại email xác minh sau{" "}
          <span className="font-semibold text-red-700">
            {formatTime(seconds)}
          </span>
        </p>
      ) : (
        <Button
          variant="ghost"
          onClick={handleResend}
          className="p-0 text-base font-semibold text-red-700 hover:underline"
        >
          Gửi lại email xác minh
        </Button>
      )}
    </div>
  );
};
