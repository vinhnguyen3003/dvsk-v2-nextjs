import { PlotSection, PlotVariantEnum } from "@/types/plotline";
import { cn } from "@/utils";

interface Props {
  section: PlotSection;
}

const PlotlineSectionCard = (props: Props) => {
  const { section } = props;
  const isPrimary = section.variant === PlotVariantEnum.Primary;

  return (
    <div
      className={cn(
        "relative rounded-lg border border-neutral-700 bg-neutral-900 p-6",
        !isPrimary && "flex flex-col gap-2 text-neutral-200",
      )}
    >
      {isPrimary && (
        <div className="absolute left-0 top-0 h-full w-2 rounded-l bg-[#9E2F2F]" />
      )}

      <h3 className="font-garamond font-bold text-[#EDCC7F]">
        {section.title}
      </h3>

      {section.content.map((text, i) => (
        <p
          key={i}
          className={cn(
            "font-garamond text-sm text-[#BEC7C8]",
            isPrimary && "mt-3",
          )}
        >
          {text}
        </p>
      ))}
    </div>
  );
};

export default PlotlineSectionCard;
