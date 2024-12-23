import HomeDesktopFlag from "@/components/pages/homes/HomeDesktopFlag";
import HomeBanner from "@/components/pages/homes/home-banners/HomeBanner";
import HomeGameIntroduction from "@/components/pages/homes/home-game-introductions/HomeGameIntroduction";

const HomePage = () => {
  return (
    <div className="bg-black">
      <div className="relative">
        <HomeBanner />
        <HomeGameIntroduction />
        <HomeDesktopFlag />
      </div>
    </div>
  );
};

export default HomePage;
