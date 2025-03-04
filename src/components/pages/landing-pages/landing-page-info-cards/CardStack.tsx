"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { INFO_CARD_LIST } from "@/constants/landingPage";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";
import { cn } from "@/utils";

const CardStack = ({ isIntersecting }: { isIntersecting: boolean }) => {
  const { setLandingPageProps } = useBoundActions();
  const currentInfoCard = useAppSelector(
    (state) => state.landingPage.currentInfoCard,
  );
  const [cards, setCards] = useState(INFO_CARD_LIST);
  const [positions, setPositions] = useState(
    INFO_CARD_LIST.reduce(
      (acc, card, index) => {
        acc[card.id] = { x: 0, y: 0, rotate: index % 2 === 0 ? -5 : 5 };
        return acc;
      },
      {} as Record<number, { x: number; y: number; rotate: number }>,
    ),
  );

  const removeCard = (id: number) => {
    if (cards.length === 0) return;
    setCards((prev) => prev.slice(0, -1));
    setLandingPageProps({
      currentInfoCard: id > INFO_CARD_LIST.length ? 1 : id,
    });
  };

  const handleDragEnd = (id: number, info: PanInfo) => {
    const thresholdX = 150;
    const thresholdY = 150;
    const { x, y } = info.offset;

    if (Math.abs(x) > thresholdX || Math.abs(y) > thresholdY) {
      removeCard(id + 1);
    } else {
      setPositions((prev) => ({
        ...prev,
        [id]: { x: 0, y: 0, rotate: prev[id]?.rotate },
      }));
    }
  };

  useEffect(() => {
    if (cards.length === 0) {
      setCards(INFO_CARD_LIST);
    }
  }, [cards]);

  return (
    <div
      className={cn(
        "relative z-10 h-[390px] w-[300px] flex-shrink-0 -translate-x-[200%] -rotate-45 transition-transform duration-700 lg:h-[550px] lg:w-[450px]",
        isIntersecting && "translate-x-0 rotate-0",
      )}
    >
      <AnimatePresence>
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            drag
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            onDragEnd={(_, info) => handleDragEnd(card.id, info)}
            initial={{
              scale: 1,
              y: -index * 10,
              rotate: positions[card.id]?.rotate,
            }}
            animate={{
              x: positions[card.id]?.x,
              y: positions[card.id]?.y,
              rotate: positions[card.id]?.rotate,
              transition: { type: "spring", stiffness: 300, damping: 20 },
            }}
            whileDrag={{ scale: 1.05, zIndex: 10 }}
            exit={{ opacity: 0, x: 400, y: 400, transition: { duration: 1 } }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute z-[2] h-full w-full cursor-grab rounded-xl bg-contain bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/landing-page/info-card-${card.id}.png)`,
            }}
          >
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/ticker-${card.tickerKey}.svg`}
              alt="ticker"
              width={200}
              height={100}
              className={cn(
                "absolute h-auto w-[100px] lg:w-[160px]",
                card.id % 2
                  ? "bottom-0 right-0 translate-x-1/3 translate-y-1/3 rotate-12"
                  : "left-0 top-0 -translate-x-1/3 -translate-y-1/3 -rotate-12",
              )}
            />
          </motion.div>
        ))}
      </AnimatePresence>
      {cards.length && (
        <span
          onClick={() => removeCard(currentInfoCard + 1)}
          className="absolute right-0 top-1/2 z-[3] flex h-10 w-10 -translate-y-1/2 translate-x-1/2 cursor-pointer select-none items-center justify-center rounded-full bg-[#6B0E01] hover:opacity-80 lg:h-20 lg:w-20"
        >
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/pattern-arrow.svg`}
            alt="arrow"
            width={40}
            height={40}
            className="h-auto w-5 lg:w-10"
          />
        </span>
      )}
    </div>
  );
};

export default CardStack;
