import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/Button";
import { useAppSelector } from "@/hooks/store";
import { formatContentWithEllipsis } from "@/utils/format";

const NftCharInfo = () => {
  const { push } = useRouter();
  const listNftOwn = useAppSelector((state) => state.nft.listNftOwn);
  const currentIndex = useAppSelector((state) => state.nft.currentIndexChar);

  const biographyFormatted = formatContentWithEllipsis(
    listNftOwn[currentIndex]?.biography[0],
    400,
  );

  const handleRedirectPage = (url: string) => {
    push(url);
  };

  return (
    <div className="container bottom-0 z-10 flex flex-col items-center justify-center gap-8 px-8 pb-20 md:px-16 xl:px-32">
      <p className="text-2xl font-bold">
        Số lượng: {listNftOwn[currentIndex]?.quantity || 0} nhân vật
      </p>
      <div className="text-center text-2xl">
        {listNftOwn.length !== 0 ? (
          <>
            <span className="font-bold">CHI TIẾT NHÂN VẬT : </span>
            {biographyFormatted}
          </>
        ) : (
          <span className="text-base font-semibold md:text-3xl">
            Bạn hiện chưa sở hữu bất kỳ nhân vật nào. Vui lòng mua hộp quà để bổ
            sung nhân vật và trải nghiệm lối chơi phong phú hơn.
          </span>
        )}
      </div>

      {listNftOwn.length !== 0 ? (
        <Button
          onClick={() =>
            handleRedirectPage(`/character/${listNftOwn[currentIndex]?.id}`)
          }
          variant="primary"
          className="h-[46px] px-12"
        >
          Xem Thêm
        </Button>
      ) : (
        <Button
          onClick={() => handleRedirectPage("/market-place")}
          variant="primary"
          className="h-[46px] px-12"
        >
          Mua hộp quà
        </Button>
      )}
    </div>
  );
};

export default NftCharInfo;
