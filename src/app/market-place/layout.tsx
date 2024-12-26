import MainContentLayout from "@/components/layouts/MainContentLayout";

export default function MarketPlace({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainContentLayout>{children}</MainContentLayout>;
}
