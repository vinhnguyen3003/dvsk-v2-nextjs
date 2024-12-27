import HomeDesktopFlag from "@/components/pages/homes/HomeDesktopFlag";
import HomeBanner from "@/components/pages/homes/home-banners/HomeBanner";
import HomeCharacters from "@/components/pages/homes/home-characters/HomeCharacters";
import HomeDevelopmentTeams from "@/components/pages/homes/home-development-teams/HomeDevelopmentTeams";
import HomeGameIntroduction from "@/components/pages/homes/home-game-introductions/HomeGameIntroduction";
import HomePartners from "@/components/pages/homes/home-partners/HomePartners";
import HomeRoadmap from "@/components/pages/homes/home-roadmaps/HomeRoadmap";

const HomePage = () => {
  return (
    <div className="bg-black">
      <div className="relative">
        <HomeBanner />
        <HomeGameIntroduction />
        <HomeCharacters />
        <HomeRoadmap />
        <HomeDevelopmentTeams />
        <HomePartners />
        <HomeDesktopFlag />
      </div>
    </div>
  );
};

export default HomePage;
