import {
  PlotlineDetailTabType,
  PlotSection,
  PlotVariantEnum,
} from "@/types/plotline";
import PrimaryCard from "./PrimaryCard";
import SectionCard from "./SectionCard";
import Elite from "./Elite";

interface Props {
  sections: PlotSection[];
  tab: string;
}

const PlotSectionRenderer = (props: Props) => {
  const { sections, tab } = props;
  const tabSections = sections.filter((s) => s.tab === tab);
  const eliteSections = sections.filter(
    (s) => s.tab === PlotlineDetailTabType.Elite,
  );

  const primary = tabSections.filter(
    (s) => s.variant === PlotVariantEnum.Primary,
  );

  const fullWidth = tabSections.filter(
    (s) => s.variant === PlotVariantEnum.Secondary && s.columns === 2,
  );

  const halfWidth = tabSections.filter(
    (s) => s.variant === PlotVariantEnum.Secondary && s.columns === 1,
  );

  if (tab === PlotlineDetailTabType.Elite) {
    return <Elite sections={eliteSections} />;
  }

  return (
    <div className="mt-10 space-y-6">
      {primary.map((section, index) => (
        <PrimaryCard key={index} section={section} />
      ))}

      {halfWidth.length > 0 && (
        <div className="grid gap-4 lg:grid-cols-2">
          {halfWidth.map((section, index) => (
            <SectionCard key={index} section={section} />
          ))}
        </div>
      )}

      {fullWidth.map((section, index) => (
        <SectionCard key={index} section={section} />
      ))}
    </div>
  );
};

export default PlotSectionRenderer;
