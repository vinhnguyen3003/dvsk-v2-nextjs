import { cn } from "@/utils";

interface DoubleCycleLoadingProps {
  className?: string;
  outerClassName?: string;
  innerClassName?: string;
  size?: "small" | "medium" | "large";
}

const DoubleCycleLoading = ({
  className,
  outerClassName,
  innerClassName,
  size = "medium",
}: DoubleCycleLoadingProps) => {
  return (
    <div
      className={cn(
        "flex w-full flex-col items-center justify-center gap-4",
        className,
      )}
      role="status"
      aria-label="Loading data..."
    >
      {/* Outer ring */}
      <div
        className={cn(
          "flex animate-spin items-center justify-center rounded-full border-4 border-solid border-transparent border-t-white",
          outerClassName,
          {
            "h-20 w-20 text-4xl": size === "large",
            "h-16 w-16 text-2xl": size === "medium",
            "h-12 w-12 text-xl": size === "small",
          },
        )}
      >
        {/* Inner ring */}
        <div
          className={cn(
            "flex animate-spin items-center justify-center rounded-full border-4 border-solid border-transparent border-t-white",
            innerClassName,
            {
              "h-16 w-16 text-2xl": size === "large",
              "h-12 w-12 text-xl": size === "medium",
              "h-8 w-8 text-base": size === "small",
            },
          )}
        />
      </div>
    </div>
  );
};

export default DoubleCycleLoading;
