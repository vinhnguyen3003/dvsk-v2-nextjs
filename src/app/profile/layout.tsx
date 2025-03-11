import { Suspense } from "react";

import MainContentLayout from "@/components/layouts/MainContentLayout";
import ProfileInitData from "@/components/pages/profiles/components/InitData";
import ProfileMainBackground from "@/components/pages/profiles/components/ProfileMainBackground";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-full w-full">
      <MainContentLayout>
        <ProfileInitData />
        <ProfileMainBackground />
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
      </MainContentLayout>
    </div>
  );
}
