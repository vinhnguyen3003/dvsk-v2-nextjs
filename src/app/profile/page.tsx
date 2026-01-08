import BackToButton from "@/components/commons/BackToButton";
import TitleTag from "@/components/commons/TitleTag";
import ProfileMainContentWrapper from "@/components/pages/profiles/ProfileMainContentWrapper";
import ProfileInitData from "@/components/pages/profiles/components/InitData";

const ProfilesPage = () => {
  return (
    <div className="main-content-min-height relative h-full w-full">
      <ProfileInitData />
      <div className="absolute inset-0 bg-gradient-to-b from-[#FEFEFB4D] to-[#F4F4ED]" />
      <div className="flex h-full w-full flex-col items-center justify-around gap-12 px-4 py-10 pt-16 md:py-24 lg:gap-32">
        <div className="relative flex w-full items-center justify-center">
          <TitleTag>HỒ SƠ CÁ NHÂN</TitleTag>
          <BackToButton />
        </div>
        <ProfileMainContentWrapper />
      </div>
    </div>
  );
};

export default ProfilesPage;
