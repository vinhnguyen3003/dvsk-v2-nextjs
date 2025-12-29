import React from "react";
import { PlotSection } from "./PlotSectionRenderer";

const SectionCard = ({ section }: { section: PlotSection }) => (
  <div className="flex flex-col gap-2 rounded-lg border border-neutral-700 bg-neutral-900 p-6 text-neutral-200">
    <h3 className="font-garamond font-bold text-[#EDCC7F]">{section.title}</h3>

    {section.content.map((text, i) => (
      <p key={i} className="font-garamond text-sm text-[#BEC7C8]">
        {text}
      </p>
    ))}
  </div>
);

export default SectionCard;
