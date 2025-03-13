import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import { cn } from "@/utils";

const FilterTimeDropdown = ({ className }: { className?: string }) => {
  return (
    <div className={cn(className)}>
      <DatePickerWithRange />
    </div>
  );
};

export default FilterTimeDropdown;
