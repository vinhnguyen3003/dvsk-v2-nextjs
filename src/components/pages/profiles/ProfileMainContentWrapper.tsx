import DailyBlessing from "./components/DailyBlessing";
import ProfileInfo from "./components/ProfileInfo";

const ProfileMainContentWrapper = () => {
  return (
    <div className="container z-0 w-full px-4 md:px-0">
      <ProfileInfo />
      <DailyBlessing />
    </div>
  );
};

export default ProfileMainContentWrapper;
