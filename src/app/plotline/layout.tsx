import MainContentLayout from "@/components/layouts/MainContentLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <MainContentLayout>{children}</MainContentLayout>;
}
