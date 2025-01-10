import { useAccount } from "wagmi";

import CopyButton from "@/components/commons/CopyButton";
import { formatHash } from "@/utils/format";

const CopyWalletAddress = () => {
  const { address } = useAccount();

  const formatedAddress = formatHash(address as string, 16);

  return (
    <div className="w-full rounded-[4px] bg-[#F4F4ED] md:w-auto">
      {address && (
        <div className="flex h-12 items-center gap-2 rounded-md border border-solid border-[#6B0E01] px-3">
          <span className="text-sm font-medium text-[#082C66] md:text-xl">
            {formatedAddress}
          </span>
          <CopyButton value={address} className="text-[#082C66]" />
        </div>
      )}
    </div>
  );
};

export default CopyWalletAddress;
