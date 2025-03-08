"use client";

import { DEVELOPMENT_ROADMAP, TIMELINE_LIST } from "@/constants/roadmap";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { cn } from "@/utils";

const HomeRoadmapTime = () => {
  const { setHomeProps } = useBoundActions();
  const selectedTimeline = useAppSelector(
    (state) => state.home.selectedTimelime,
  );
  const handleSelectTimeLine = (timeline: number) => {
    if (!DEVELOPMENT_ROADMAP[timeline]) return;
    setHomeProps({
      selectedTimelime: timeline,
    });
  };

  return (
    <div className="mb-8 flex w-full items-center justify-center md:mb-16">
      {TIMELINE_LIST.map((timeline, index, timelines) => (
        <div className="flex flex-1 flex-col items-center gap-4" key={timeline}>
          <p
            className={cn(
              "text-base font-bold italic text-[#879799] md:text-5xl",
              selectedTimeline >= timeline &&
                "bg-gradient-to-b from-[#FFF2D3] to-[#D39400] bg-clip-text text-transparent",
              !DEVELOPMENT_ROADMAP[timeline] && "opacity-60",
            )}
          >
            {timeline}
          </p>
          <div
            className={cn(
              "relative flex w-full items-center justify-center",
              index !== timelines.length - 1 &&
                "after:absolute after:left-[65.5%] after:top-[0.95rem] after:inline-block after:h-0.5 after:w-[69%] after:content-[''] md:after:left-[54%] md:after:w-[92%]",
              selectedTimeline > timeline
                ? "after:bg-[#D39400]"
                : "after:bg-[#879799]",
            )}
          >
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border border-solid",
                selectedTimeline >= timeline
                  ? "border-[#D39400]"
                  : "border-[#879799]",
                DEVELOPMENT_ROADMAP[timeline]
                  ? "cursor-pointer"
                  : "cursor-default opacity-70",
              )}
              onClick={() => handleSelectTimeLine(timeline)}
            >
              <span
                className={cn(
                  "inline-block h-4 w-4 rounded-full",
                  selectedTimeline >= timeline
                    ? "bg-[#D39400]"
                    : "bg-[#879799]",
                  !DEVELOPMENT_ROADMAP[timeline] && "opacity-70",
                )}
              ></span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HomeRoadmapTime;
