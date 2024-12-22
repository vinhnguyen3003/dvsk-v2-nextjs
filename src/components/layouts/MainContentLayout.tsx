import MainFooter from "../footers/MainFooter";
import MainHeader from "../headers/MainHeader";

const MainContentLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <MainHeader />
      {children}
      <MainFooter />
    </>
  );
};

export default MainContentLayout;
