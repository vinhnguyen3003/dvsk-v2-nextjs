import { PlotSection } from "@/types/plotline";
import React from "react";

interface Props {
  section: PlotSection;
}

const SectionCard = (props: Props) => {
  const { section } = props;

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-solid border-neutral-700 bg-neutral-900 p-6 text-neutral-200">
      <h3 className="font-garamond font-bold text-[#EDCC7F]">
        {section.title}
      </h3>

      {section.content.map((text, i) => (
        <p key={i} className="font-garamond text-sm text-[#BEC7C8]">
          {text}
        </p>
      ))}
    </div>
  );
};

export default SectionCard;
