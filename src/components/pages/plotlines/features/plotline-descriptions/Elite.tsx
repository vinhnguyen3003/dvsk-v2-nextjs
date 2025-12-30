import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/Carousel";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { PlotSection } from "@/types/plotline";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { useRef } from "react";

interface Props {
  sections: PlotSection[];
}

const Elite = (props: Props) => {
  const { sections } = props;
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const prevButtonRef = useRef<HTMLButtonElement>(null);

  const handleTriggerNextButton = () => {
    if (nextButtonRef.current) {
      nextButtonRef.current.click();
    }
  };

  const handleTriggerPrevButton = () => {
    if (prevButtonRef.current) {
      prevButtonRef.current.click();
    }
  };
  return (
    <div className="relative mt-10 flex h-full w-full flex-col gap-6 lg:max-h-[1080px] lg:gap-4">
      <Carousel
        plugins={[
          Autoplay({
            delay: 4000,
          }),
        ]}
        opts={{
          align: "start",
          loop: true,
        }}
      >
        <CarouselContent>
          {sections.map((section, index) => (
            <CarouselItem key={index}>
              <div className="relative h-full w-full bg-gradient-to-t from-black via-transparent to-transparent">
                <Image
                  alt={section.title}
                  src={`${GET_STATIC_IMAGE_URL}/assets/images/stories/${section.image}`}
                  width={800}
                  height={460}
                  className="h-full w-full rounded-lg object-cover"
                />

                <div className="z-1 absolute inset-full h-full w-full -translate-x-full -translate-y-full bg-gradient-to-t from-black via-transparent to-transparent"></div>

                <div className="absolute bottom-2 left-2 flex-col gap-2">
                  <h2 className="font-garamond font-bold text-[#EDCC7F]">
                    {section.title}
                  </h2>

                  <div className="text-xs font-normal text-[#BEC7C8]">
                    {section.content.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden" ref={prevButtonRef} />
        <CarouselNext className="hidden" ref={nextButtonRef} />
      </Carousel>

      <div
        onClick={handleTriggerPrevButton}
        className="absolute left-0 top-1/2 z-10 translate-y-[-50%] cursor-pointer lg:-left-20"
      >
        <Image
          alt="action-carousel"
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/home-carousel-right-arrow.png`}
          width={74}
          height={147}
          className="h-[76px] w-[38px] lg:h-[147px] lg:w-[74px]"
        />
      </div>

      <div
        onClick={handleTriggerNextButton}
        className="absolute right-0 top-1/2 z-10 translate-y-[-50%] cursor-pointer lg:-right-20"
      >
        <Image
          alt="action-carousel"
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/home-carousel-left-arrow.png`}
          width={74}
          height={147}
          className="h-[76px] w-[38px] lg:h-[147px] lg:w-[74px]"
        />
      </div>
    </div>
  );
};

export default Elite;
