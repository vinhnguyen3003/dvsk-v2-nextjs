"use client";

import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export const HeaderMobileAuth = () => {
  // const pathname = cleanPath(usePathname() || "/");
  const router = useRouter();
  // const t = useTranslations();

  return (
    <header className="fixed top-0 z-40 block w-full border-b border-neutral-100 bg-white shadow dark:border-neutral-800 dark:bg-black lg:hidden">
      <div>
        <div className="flex h-20 items-center justify-between">
          {/* <MainLogo /> */}

          {/* Right: actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <Button
              size="sm"
              className="hidden rounded-full px-6 lg:inline-flex"
              onClick={() => router.push("/login")}
            >
              button
            </Button>

            {/* Mobile menu */}
            {/* <MobileMenu pathname={pathname} /> */}
          </div>
        </div>
      </div>
    </header>
  );
};
