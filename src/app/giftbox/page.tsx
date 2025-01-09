import HandleDataLayout from "@/components/pages/giftboxs/features/HandleDataLayout";
import Giftbox from "@/components/pages/giftboxs/Giftbox";
import GiftBoxBackground from "@/components/pages/giftboxs/GiftBoxBackground";
import NftGiftCardDialog from "@/components/pages/giftboxs/nft-gift-card-dialogs/NftGiftCardDialog";

export default function GiftboxPage() {
  return (
    <>
      <div className="relative">
        <GiftBoxBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FEFEFB4D] to-[#F4F4ED]" />
        <Giftbox />
      </div>
      <NftGiftCardDialog />
      <HandleDataLayout />
    </>
  );
}
