import { PlotSection } from "@/types/plotline";
import React from "react";

interface Props {
  section: PlotSection;
}

const PrimaryCard = (props: Props) => {
  const { section } = props;

  return (
    <div className="relative rounded-lg border border-solid border-neutral-700 bg-neutral-900 p-6">
      <div className="absolute left-0 top-0 h-full w-2 rounded-l bg-[#9E2F2F]" />

      <h3 className="font-garamond font-bold text-[#EDCC7F]">
        {section.title}
      </h3>

      {section.content.map((text, i) => (
        <p key={i} className="mt-3 font-garamond text-sm text-[#BEC7C8]">
          {text}
        </p>
      ))}
    </div>
  );
};

export default PrimaryCard;
