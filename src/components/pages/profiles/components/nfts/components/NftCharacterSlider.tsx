"use client";

import { readContract } from "@wagmi/core";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAccount } from "wagmi";
import { useMediaQuery } from "react-responsive";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/Carousel";
import { ALL_CHARACTER_LIST } from "@/constants/character";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import { CHAIN_ID, CONTRACT_ADDRESS, FUNCTION_NAME } from "@/constants/web3";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { StarFilterType } from "@/types/character";
import { IProfileNftCard } from "@/types/profile";
import { cn, convertVIEtaENG } from "@/utils";
import nftAbi from "@/wagmi/abis/nftAbi.json";
import { config } from "@/wagmi/config";
import NftCharacterCard from "./NftCharacterCard";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";
import NoResultsDisplay from "@/components/pages/commons/NoResultsDisplay";
import { EToken } from "@/types/web3";

const NftCharacterSlider = () => {
  const [mounted] = useCheckHydrationMismatch();
  const { setProfileProps } = useBoundActions();
  const [originNftList, setOriginNftList] = useState<IProfileNftCard[]>([]);
  const listNftOwn = useAppSelector((state) => state.profile.listNftOwn);
  const currentIndex = useAppSelector(
    (state) => state.profile.currentIndexChar,
  );
  const starFilterValue = useAppSelector(
    (state) => state.profile.starFilterValue,
  );
  const phaseFilterValue = useAppSelector(
    (state) => state.profile.phaseFilterValue,
  );
  const searchKeyword = useAppSelector((state) => state.profile.searchKeyword);
  const { address } = useAccount();
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const prevButtonRef = useRef<HTMLButtonElement>(null);
  const [api, setApi] = useState<CarouselApi>();
  const isSmallDesktop = useMediaQuery({
    query: `(max-width: ${MEDIA_QUERY.DESKTOP_LAPTOP}px)`,
  });

  const handleTriggerNextButton = () => {
    if (nextButtonRef.current) {
      nextButtonRef.current.click();
    }
    setProfileProps({
      currentIndexChar:
        currentIndex === listNftOwn.length - 1 ? 0 : currentIndex + 1,
    });
  };

  const handleTriggerPrevButton = () => {
    if (prevButtonRef.current) {
      prevButtonRef.current.click();
    }
    setProfileProps({
      currentIndexChar:
        currentIndex === 0 ? listNftOwn.length - 1 : currentIndex - 1,
    });
  };

  const handleClickNft = (index: number) => {
    // if list item < 3 , active the function
    if (listNftOwn.length <= 3) {
      setProfileProps({
        currentIndexChar: index,
      });
    }
  };

  const renderBasisCarouse = useMemo(() => {
    const defaultMaxCarouselItem = 3;

    if (listNftOwn.length === 2) {
      return "lg:basis-1/2";
    } else if (listNftOwn.length >= defaultMaxCarouselItem) {
      return "lg:basis-1/3";
    }
    return "";
  }, [listNftOwn]);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const fetchUserNFT = async () => {
    const nftAddress = CONTRACT_ADDRESS[EToken.NFT][CHAIN_ID] as `0x${string}`;

    const listBalanceOfUserNft = await Promise.all(
      ALL_CHARACTER_LIST.map((item) => {
        return readContract(config, {
          abi: nftAbi,
          address: nftAddress,
          functionName: FUNCTION_NAME.BALANCE_OF,
          args: [address, item.id],
        });
      }),
    );

    const updateCharacterList = listBalanceOfUserNft.map((quantity, index) => {
      return { ...ALL_CHARACTER_LIST[index], quantity: Number(quantity) };
    });

    const getCharacterListOwn = updateCharacterList.filter(
      (item) => item.quantity !== 0,
    ) as Array<IProfileNftCard>;

    let indexChar = 0;
    if (getCharacterListOwn.length <= 2 || isSmallDesktop) {
      indexChar = 0;
    } else {
      indexChar = 1;
    }

    setProfileProps({
      listNftOwn: getCharacterListOwn,
      currentIndexChar: indexChar,
    });
    setOriginNftList(getCharacterListOwn);
  };

  // HANDLE SELECT CAROUSEL ACTION
  useEffect(() => {
    if (!api) {
      return;
    }

    api.on("select", () => {
      let indexChar = api.selectedScrollSnap();

      if (indexChar >= listNftOwn.length - 1) {
        indexChar = 0;
      } else {
        indexChar = indexChar + 1;
      }
      setProfileProps({ currentIndexChar: indexChar });
    });
  }, [api, listNftOwn]);

  // FETCH BALANCE
  // useEffect(() => {
  //   if (address) {
  //     fetchUserNFT();
  //   }
  // }, [address]);

  // FILTER
  useEffect(() => {
    const parseSearchKeyword = convertVIEtaENG(
      searchKeyword.toLocaleLowerCase(),
    );

    const newNftList = originNftList?.filter((nft) => {
      const convertedNftName = convertVIEtaENG(nft.name.toLowerCase());
      const nftNameCondition = convertedNftName.includes(parseSearchKeyword);
      const starFilterValueCondition =
        starFilterValue === StarFilterType.All
          ? true
          : nft.level === Number(starFilterValue);
      const phaseFilterCondition = phaseFilterValue === nft.phase;

      return (
        nftNameCondition && starFilterValueCondition && phaseFilterCondition
      );
    });

    let indexChar = 0;
    if (newNftList && newNftList.length <= 2) {
      indexChar = 0;
    } else {
      indexChar = 1;
    }
    setProfileProps({
      currentIndexChar: indexChar,
      listNftOwn: newNftList,
    });
  }, [originNftList, searchKeyword, starFilterValue, phaseFilterValue]);

  // CALL WHEN CHANGE DEVICE MOBILE AND DESKTOP
  useEffect(() => {
    if (!api) {
      return;
    }
    if (isSmallDesktop) {
      api.reInit({
        align: "start",
        loop: true,
        startIndex: currentIndex,
      });
    } else {
      api.reInit({
        align: "start",
        loop: true,
        startIndex: listNftOwn.length,
      });
    }
  }, [isSmallDesktop, listNftOwn, api]);

  if (!mounted) return null;

  return (
    <>
      {listNftOwn.length ? (
        <div className="relative z-[3] w-full">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            setApi={setApi}
            className="container px-4 xl:px-24"
          >
            <CarouselContent className="items-center">
              {listNftOwn?.map((item, index) => {
                const isCenter = currentIndex === index;
                return (
                  <CarouselItem
                    onClick={() => handleClickNft(index)}
                    key={index}
                    className={cn(
                      renderBasisCarouse,
                      "flex h-[600px] cursor-pointer items-center justify-center active:cursor-grabbing lg:h-[700px] xl:pl-8",
                    )}
                  >
                    <NftCharacterCard isCenter={isCenter} data={item} />
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="hidden" ref={prevButtonRef} />
            <CarouselNext className="hidden" ref={nextButtonRef} />
          </Carousel>
          <div
            onClick={handleTriggerPrevButton}
            className="absolute left-0 top-1/2 z-50 -translate-y-1/2 cursor-pointer"
          >
            <Image
              alt="action-carousel"
              src={`${GET_STATIC_IMAGE_URL}/assets/images/home/home-carousel-left-arrow.png`}
              width={74}
              height={147}
              className="h-[76px] w-[38px] md:h-[147px] md:w-[74px]"
            />
          </div>
          <div
            onClick={handleTriggerNextButton}
            className="absolute right-0 top-1/2 z-50 -translate-y-1/2 cursor-pointer"
          >
            <Image
              alt="action-carousel"
              src={`${GET_STATIC_IMAGE_URL}/assets/images/home/home-carousel-right-arrow.png`}
              width={74}
              height={147}
              className="h-[76px] w-[38px] md:h-[147px] md:w-[74px]"
            />
          </div>
        </div>
      ) : (
        <NoResultsDisplay className="h-[600px] md:h-[700px]" />
      )}
    </>
  );
};

export default NftCharacterSlider;
