"use client";

import { useSearchParams } from "next/navigation";

import { SelectFilter } from "@/components/pages/commons/SelectFilter";

const DropdownRewardHistory = () => {
  const searchParams = useSearchParams();
  const floorValue = searchParams.get("floor") ?? undefined;
  const commissionValue = searchParams.get("commission") ?? undefined;
  const typeValue = searchParams.get("type") ?? undefined;

  return (
    <div className="flex w-full flex-col gap-4 lg:flex lg:flex-row lg:items-center lg:justify-start">
      <div className="flex gap-2 lg:w-auto">
        <SelectFilter
          label="Tầng"
          // This is a dummy data, you can replace it with your own data
          items={Array.from({ length: 5 }, (_, i) => ({
            value: `levelF${i + 1}`,
            label: `F${i + 1}`,
          }))}
          paramKey="floor"
          value={floorValue}
          className="h-[48px] w-1/5 flex-grow border-2 border-[#6B0E01] bg-[#F4F4ED] text-base text-[#082C66] lg:w-[100px] lg:text-lg"
        />
        <SelectFilter
          label="Hoa Hồng"
          // This is a dummy data, you can replace it with your own data
          items={[
            { value: "8", label: "8%" },
            { value: "5", label: "5%" },
            { value: "3", label: "3%" },
            { value: "1", label: "1%" },
          ]}
          paramKey="commission"
          value={commissionValue}
        />
        <SelectFilter
          label="Loại"
          // This is a dummy data, you can replace it with your own data
          items={[
            { value: "typeCommission", label: "Thưởng hoa hồng" },
            { value: "typeBuyChest", label: "Mua Rương" },
          ]}
          paramKey="type"
          value={typeValue}
          className="h-[48px] w-1/4 flex-grow border-2 border-[#6B0E01] bg-[#F4F4ED] text-base text-[#082C66] lg:w-[170px] lg:text-lg"
        />
      </div>
    </div>
  );
};

export default DropdownRewardHistory;
