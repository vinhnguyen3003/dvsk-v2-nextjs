import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import { cn } from "@/utils";

const FilterTimeDropdown = ({ className }: { className?: string }) => {
  return (
    <div className={cn(className)}>
      <DatePickerWithRange buttonClassName="h-[40px]" />
    </div>
  );
};

export default FilterTimeDropdown;
