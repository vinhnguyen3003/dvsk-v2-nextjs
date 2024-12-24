import HomeDesktopFlag from "@/components/pages/homes/HomeDesktopFlag";
import HomeBanner from "@/components/pages/homes/home-banners/HomeBanner";
import HomeCharacters from "@/components/pages/homes/home-characters/HomeCharacters";
import HomeDevelopmentTeams from "@/components/pages/homes/home-development-teams/HomeDevelopmentTeams";
import HomeGameIntroduction from "@/components/pages/homes/home-game-introductions/HomeGameIntroduction";
import HomePartners from "@/components/pages/homes/home-partners/HomePartners";
import HomeRoutes from "@/components/pages/homes/home-routes/HomeRoutes";

const HomePage = () => {
  return (
    <div className="bg-black">
      <div className="relative">
        <HomeBanner />
        <HomeGameIntroduction />
        <HomeCharacters />
        <HomeRoutes />
        <HomeDevelopmentTeams />
        <HomePartners />
        <HomeDesktopFlag />
      </div>
    </div>
  );
};

export default HomePage;
