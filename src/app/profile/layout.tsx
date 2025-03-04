import MainContentLayout from "@/components/layouts/MainContentLayout";
import ProfileInitData from "@/components/pages/profiles/components/InitData";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <MainContentLayout>
      <ProfileInitData />
      {children}
    </MainContentLayout>
  );
}
