import React from "react";
import { Star } from "lucide-react";

const LevelInformation = ({ level }: { level: number }) => {
  return (
    <div className="my-3 flex gap-2">
      {new Array(level).fill(null).map((_, index) => (
        <Star
          key={index}
          className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54] md:h-9 md:w-9"
        />
      ))}
    </div>
  );
};

export default LevelInformation;
