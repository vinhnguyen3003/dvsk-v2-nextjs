import MainContentLayout from "@/components/layouts/MainContentLayout";
import StoreBackground from "@/components/pages/stores/features/StoreBackground";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-full w-full">
      <MainContentLayout>
        <StoreBackground />
        {children}
      </MainContentLayout>
    </div>
  );
}
