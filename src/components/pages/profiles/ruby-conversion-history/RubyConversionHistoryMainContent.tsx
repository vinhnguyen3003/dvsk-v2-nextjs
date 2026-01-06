import TitleTag from "@/components/commons/TitleTag";
import DropdownRubyConversionHistory from "./DropdownRubyConversionHistory";
import TableMobileRubyConversionHistory from "./MobileTableRubyConversionHistory";
import TableRubyConversionHistory from "./TableRubyConversionHistory";
import BackToButton from "@/components/commons/BackToButton";

const RubyConversionHistoryMainContent = () => {
  return (
    <div className="main-content-min-height relative z-10 px-4 py-10 pt-16 md:px-6 md:py-24 xl:px-6">
      <div className="relative mb-10 flex items-center justify-center lg:mb-16">
        <BackToButton redirecLink="/deposit" />
        <TitleTag>LỊCH SỬ QUY ĐỔI RUBY</TitleTag>
      </div>
      <div className="container flex flex-col gap-4">
        <DropdownRubyConversionHistory />
        <div className="hidden md:block">
          <TableRubyConversionHistory />
        </div>
        <div className="block md:hidden">
          <TableMobileRubyConversionHistory />
        </div>
      </div>
    </div>
  );
};

export default RubyConversionHistoryMainContent;
