import PrimaryCard from "./PrimaryCard";
import SectionCard from "./SectionCard";

export type PlotSection = {
  tab: string;
  title: string;
  content: string[];
  variant?: string;
  columns?: number;
};

type Props = {
  sections: PlotSection[];
  tab: string;
};

const PlotSectionRenderer = ({ sections, tab }: Props) => {
  const tabSections = sections.filter((s) => s.tab === tab);

  const primary = tabSections.filter((s) => s.variant === "primary");

  const fullWidth = tabSections.filter(
    (s) => s.variant !== "primary" && s.columns === 2,
  );

  const halfWidth = tabSections.filter(
    (s) => s.variant !== "primary" && s.columns === 1,
  );

  return (
    <div className="mt-10 space-y-6">
      {/* Primary block */}
      {primary.map((section, index) => (
        <PrimaryCard key={index} section={section} />
      ))}

      {/* Two-column grid blocks */}
      {halfWidth.length > 0 && (
        <div className="grid gap-4 lg:grid-cols-2">
          {halfWidth.map((section, index) => (
            <SectionCard key={index} section={section} />
          ))}
        </div>
      )}

      {/* Full-width normal blocks */}
      {fullWidth.map((section, index) => (
        <SectionCard key={index} section={section} />
      ))}
    </div>
  );
};

export default PlotSectionRenderer;
