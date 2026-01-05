import React from "react";

const LevelInformation = ({ level }: { level: number }) => {
  return (
    <div className="z-[3] my-3 flex gap-2">
      {new Array(level).fill(null).map((_, index) => (
        <i
          key={index}
          className="icon-star text-2xl text-[#E5BA54] lg:text-4xl"
        />
      ))}
    </div>
  );
};

export default LevelInformation;
