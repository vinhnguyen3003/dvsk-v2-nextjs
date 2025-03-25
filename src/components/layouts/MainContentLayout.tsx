import MainFooter from "../footers/MainFooter";
import MainHeader from "../headers/MainHeader";

const MainContentLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="mt-16 md:mt-20">
      <MainHeader />
      {children}
      <MainFooter />
    </div>
  );
};

export default MainContentLayout;
