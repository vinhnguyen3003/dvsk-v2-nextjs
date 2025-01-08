import { MousePointer2 } from "lucide-react";
import { useRouter } from "next/navigation";

const BackToBtn = () => {
  const router = useRouter();

  const handleBackPage = () => {
    router.back();
  };

  return (
    <div
      onClick={handleBackPage}
      className="relative z-20 hidden cursor-pointer items-center gap-1 pl-4 pt-4 hover:opacity-80 md:flex"
    >
      <MousePointer2 className="h-9 w-9 rotate-[-45deg] fill-[#D39400] text-[#D39400]" />
      <span className="text-xl font-semibold text-[#D39400]">Trở về</span>
    </div>
  );
};

export default BackToBtn;
