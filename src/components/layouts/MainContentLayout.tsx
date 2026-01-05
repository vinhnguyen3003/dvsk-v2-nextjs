import MainFooter from "../footers/MainFooter";
import MainHeader from "../headers/MainHeader";

const MainContentLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <MainHeader />
      {children}
      <MainFooter />
    </div>
  );
};

export default MainContentLayout;
