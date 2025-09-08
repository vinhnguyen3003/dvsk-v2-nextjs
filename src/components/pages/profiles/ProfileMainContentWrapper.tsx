import CommissionRubyPanel from "./components/commission-ruby/CommissionRubyPanel";
import DailyBlessing from "./components/daily-blessing/DailyBlessing";
import NftOwnershipDisplay from "./components/nfts/NftOwnershipDisplay";
import ProfileInfo from "./components/profile-info/ProfileInfo";

const ProfileMainContentWrapper = () => {
  return (
    <div className="container z-0 w-full">
      <ProfileInfo />
      <DailyBlessing />
      <NftOwnershipDisplay />
      <CommissionRubyPanel />
    </div>
  );
};

export default ProfileMainContentWrapper;
