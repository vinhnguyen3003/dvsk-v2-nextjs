import MainContentLayout from "@/components/layouts/MainContentLayout";

export default function DepositLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MainContentLayout>{children}</MainContentLayout>;
}
