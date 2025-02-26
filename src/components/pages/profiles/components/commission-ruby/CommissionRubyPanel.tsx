import SmallTitleTextBox from "@/components/commons/SmallTitleTextBox";
import LevelCommissionDisplay from "./components/LevelCommissionDisplay";
import ReferralOverview from "./components/ReferralOverview";
import LevelUpCondition from "./components/LevelUpCondition";
import TopRubyBranchHonors from "./components/TopRubyBranchHonors";

const CommissionRubyPanel = () => {
  return (
    <section className="relative mt-6 flex h-full w-full flex-col items-center justify-center gap-4 rounded-lg border-2 border-solid border-[#A2AFB1] bg-[#F4F4ED] px-4 py-4 lg:gap-6 lg:py-5">
      <SmallTitleTextBox>
        <h3 className="profile-text-color z-10 text-sm font-bold uppercase sm:text-lg md:text-xl lg:text-[32px]">
          Hoa hồng Ruby
        </h3>
      </SmallTitleTextBox>
      <LevelCommissionDisplay />
      <ReferralOverview />
      <LevelUpCondition />
      <TopRubyBranchHonors />
    </section>
  );
};

export default CommissionRubyPanel;
