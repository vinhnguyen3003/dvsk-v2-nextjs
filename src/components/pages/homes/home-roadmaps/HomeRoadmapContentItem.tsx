import Image from "next/image";
import { useMediaQuery } from "react-responsive";

import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";
import { IDevelopmentRoadmapItem } from "@/types/roadmap";

const HomeRoadmapContentItem = ({
  data,
  indexItem,
}: {
  data: IDevelopmentRoadmapItem;
  indexItem: number;
}) => {
  const [mounted] = useCheckHydrationMismatch();

  const isTablet = useMediaQuery({
    query: `(max-width: ${MEDIA_QUERY.DESKTOP_LAPTOP}px)`,
  });

  if (!mounted) return;

  return (
    <div
      style={{
        marginTop: isTablet ? "0" : `${150 - 50 * indexItem}px`,
      }}
      className="relative h-full pb-4"
    >
      <div className="flex h-full flex-col items-start gap-4 rounded-2xl bg-gradient-to-b from-[#A63B2C] to-[#6B0E01] px-4 py-10 text-sm text-whiteBase md:gap-10 md:px-6 md:py-16 md:text-2xl">
        <div className="font-extrabold">{data.timeLine}</div>
        <div className="font-semibold">{data.title}:</div>
        {data.content.map((item, index) => (
          <p key={index} className="font-normal">
            * {item}
          </p>
        ))}
      </div>

      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <Image
            alt="quarter-tag"
            src={`${GET_STATIC_IMAGE_URL}/assets/images/home/quarter-tag.png`}
            width={500}
            height={500}
            className="h-[37px] w-[90px] md:h-[48px] md:w-[131px]"
          />
          <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-base font-bold italic text-[#7F5900] md:text-2xl">
            Quý {indexItem + 1}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomeRoadmapContentItem;
