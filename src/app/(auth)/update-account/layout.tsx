export default async function UpdateAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen w-full bg-white">{children}</div>;
}
