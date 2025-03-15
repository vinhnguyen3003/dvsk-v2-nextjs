import Store from "@/components/pages/stores/Store";
import HandleDataLayout from "@/components/pages/stores/features/HandleDataLayout";
import StoreBackground from "@/components/pages/stores/features/StoreBackground";

export default function StorePage() {
  return (
    <>
      <div className="main-content-min-height relative">
        <StoreBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FEFEFB4D] to-[#F4F4ED]" />
        <Store />
      </div>
      <HandleDataLayout />
    </>
  );
}
