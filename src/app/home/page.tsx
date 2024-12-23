import HomeDesktopFlag from "@/components/pages/homes/HomeDesktopFlag";
import HomeBanner from "@/components/pages/homes/home-banners/HomeBanner";

const HomePage = () => {
  return (
    <div className="bg-black">
      <div className="relative">
        <HomeBanner />
        <HomeDesktopFlag />
      </div>
    </div>
  );
};

export default HomePage;
