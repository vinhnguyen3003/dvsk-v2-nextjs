import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const NftCloudGraphic = () => {
  return (
    <>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/nfts/cloud-nft.png`}
        alt="bg-cloud"
        width={150}
        height={150}
        className="absolute bottom-[20%] left-0 z-10 -translate-x-[40%]"
      />

      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/nfts/cloud-nft.png`}
        alt="bg-cloud"
        width={150}
        height={150}
        className="absolute bottom-[15%] right-0 z-10 translate-x-[40%]"
      />
    </>
  );
};

export default NftCloudGraphic;
