"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";

import { PlotlineDetailTabType } from "@/types/plotline";
import BorderGuard from "../plotline-descriptions/BorderGuard";
import Role from "../plotline-descriptions/Role";
import Society from "../plotline-descriptions/Society";
import Terrain from "../plotline-descriptions/Terrain";

const PlotlineDetailTab = () => {
  const tabData = [
    {
      name: PlotlineDetailTabType.Terrain,
      triggerLabel: "Địa Thế",
      childContent: <Terrain />,
    },
    {
      name: PlotlineDetailTabType.Society,
      triggerLabel: "Xã Hội",
      childContent: <Society />,
    },
    {
      name: PlotlineDetailTabType.BorderGuard,
      triggerLabel: "Biên Phòng",
      childContent: <BorderGuard />,
    },
    {
      name: PlotlineDetailTabType.Role,
      triggerLabel: "Tinh nhuệ",
      childContent: <Role />,
    },
  ];

  return (
    <Tabs defaultValue={PlotlineDetailTabType.Terrain}>
      <TabsList className="flex w-full justify-center gap-6 border-none bg-transparent p-0">
        {tabData.map((tab) => (
          <TabsTrigger
            key={tab.name}
            value={tab.name}
            className="relative border-none bg-transparent font-garamond text-2xl tracking-wide text-neutral-300 hover:text-[#FBE190] data-[state=active]:text-[#FBE190]"
          >
            {tab.triggerLabel}
          </TabsTrigger>
        ))}
      </TabsList>

      {tabData.map((tab) => (
        <TabsContent key={tab.name} value={tab.name} className="max-w-[800px]">
          {tab.childContent}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default PlotlineDetailTab;
