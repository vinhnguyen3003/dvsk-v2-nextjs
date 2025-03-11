import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import { cn } from "@/utils";

const DropdownHistoryOfBlessing = ({
  className,
  buttonClassName,
}: {
  className?: string;
  buttonClassName?: string;
}) => {
  return (
    <div className={cn(`mr-auto ${className}`)}>
      <DatePickerWithRange buttonClassName={buttonClassName} />
    </div>
  );
};

export default DropdownHistoryOfBlessing;
