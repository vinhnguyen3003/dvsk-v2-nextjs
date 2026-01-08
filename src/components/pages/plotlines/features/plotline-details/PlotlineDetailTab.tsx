"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";

import { PLOT_LINE_LIST } from "@/constants/plotline";
import { PlotlineDetailTabType } from "@/types/plotline";
import { useParams } from "next/navigation";
import PlotSectionRenderer from "../plotline-descriptions/PlotSectionRenderer";

const PlotlineDetailTab = () => {
  const tabData = [
    {
      name: PlotlineDetailTabType.Terrain,
      triggerLabel: "Địa Thế",
    },
    {
      name: PlotlineDetailTabType.Society,
      triggerLabel: "Xã Hội",
    },
    {
      name: PlotlineDetailTabType.BorderGuard,
      triggerLabel: "Biên Phòng",
    },
    {
      name: PlotlineDetailTabType.Elite,
      triggerLabel: "Tinh nhuệ",
    },
  ];

  const params = useParams();

  const plotLineItem = PLOT_LINE_LIST.find((item) => item.id === params.id);

  return (
    <Tabs defaultValue={PlotlineDetailTabType.Terrain}>
      <TabsList className="flex w-full justify-center bg-transparent p-0">
        {tabData.map((tab) => (
          <TabsTrigger
            key={tab.name}
            value={tab.name}
            className="relative border-none bg-transparent font-garamond text-base tracking-wide text-neutral-300 hover:text-[#FBE190] data-[state=active]:text-[#FBE190] lg:text-2xl"
          >
            {tab.triggerLabel}
          </TabsTrigger>
        ))}
      </TabsList>

      {tabData.map((tab) => (
        <TabsContent
          key={tab.name}
          value={tab.name}
          className="w-full max-w-[350px] lg:max-w-[800px]"
        >
          <PlotSectionRenderer
            sections={plotLineItem?.sections ?? []}
            tab={tab.name}
          />
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default PlotlineDetailTab;
