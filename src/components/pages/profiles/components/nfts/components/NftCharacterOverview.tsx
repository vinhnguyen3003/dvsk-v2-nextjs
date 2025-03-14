"use client";

import { useAppSelector } from "@/hooks/store";

const NftCharacterOverview = () => {
  const listNftOwn = useAppSelector((state) => state.profile.listNftOwn);
  const currentIndex = useAppSelector(
    (state) => state.profile.currentIndexChar,
  );

  return (
    <div className="z-10 my-8 flex flex-col items-center justify-center gap-8">
      <p className="text-2xl font-bold">
        Số lượng: {listNftOwn[currentIndex]?.quantity || 0} nhân vật
      </p>
    </div>
  );
};

export default NftCharacterOverview;
