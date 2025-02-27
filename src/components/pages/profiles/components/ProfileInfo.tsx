import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import Image from "next/image";
import React from "react";

type ProfileInfoProps = {
  username?: string;
  idGame?: string;
  level?: string;
};

const ProfileInfo = ({
  username = "Dogbiker",
  idGame = "Dogbiker1234",
  level = "24",
}: ProfileInfoProps) => {
  return (
    <section className="relative flex w-full items-center justify-around overflow-hidden rounded-lg bg-[#400801] p-6 md:px-12 md:py-8">
      <div className="absolute h-[100px] w-full lg:h-[200px]">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/info-bg-section.png`}
          alt="box-info"
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <h4 className="profile-text-color text-sm font-semibold md:text-xl lg:text-2xl">
          Username:
        </h4>
        <h3 className="profile-text-color text-base font-extrabold md:text-3xl lg:text-[40px]">
          {username}
        </h3>
      </div>
      <hr className="h-12 w-px bg-white" />
      <div className="flex flex-col items-center gap-2">
        <h4 className="profile-text-color text-sm font-semibold md:text-xl lg:text-2xl">
          ID game:
        </h4>
        <h3 className="profile-text-color text-base font-extrabold md:text-3xl lg:text-[40px]">
          {idGame}
        </h3>
      </div>
      <hr className="h-12 w-px bg-white" />
      <div className="flex flex-col items-center gap-2">
        <h4 className="profile-text-color text-sm font-semibold md:text-xl lg:text-2xl">
          Level:
        </h4>
        <h3 className="profile-text-color text-base font-extrabold md:text-3xl lg:text-[40px]">
          {level}
        </h3>
      </div>
    </section>
  );
};

export default ProfileInfo;
