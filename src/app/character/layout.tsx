import MainContentLayout from "@/components/layouts/MainContentLayout";

export default function Character({ children }: { children: React.ReactNode }) {
  return <MainContentLayout>{children}</MainContentLayout>;
}
