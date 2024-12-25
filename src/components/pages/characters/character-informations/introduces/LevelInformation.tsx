import React from "react";
import { Star } from "lucide-react";

const LevelInformation = () => {
  return (
    <div className="my-3 flex gap-2">
      <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54] md:h-9 md:w-9" />
      <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54] md:h-9 md:w-9" />
      <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54] md:h-9 md:w-9" />
      <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54] md:h-9 md:w-9" />
      <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54] md:h-9 md:w-9" />
    </div>
  );
};

export default LevelInformation;
