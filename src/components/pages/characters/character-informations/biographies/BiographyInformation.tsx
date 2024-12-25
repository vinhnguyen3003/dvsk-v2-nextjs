import React from "react";
import TitleTag from "@/components/commons/TitleTag";
import LegionInformation from "./LegionInformation";
import FactionInformation from "./FactionInformation";

const BiographyInformation = () => {
  return (
    <div className="relative z-20 mt-[-2px] bg-[#F4F4ED] px-4 pb-20 pt-6 lg:px-10 lg:pt-20">
      <div className="flex w-full justify-center">
        <TitleTag>
          <span className="uppercase">Tiểu sử - Phe phái</span>
        </TitleTag>
      </div>
      <div className="mt-10 text-justify text-base leading-7 lg:mt-12 lg:text-2xl lg:leading-9">
        Lưu Quang là một trong những người lãnh đạo thành lập nên Tây Quang
        Thành. Thông thạo sông nước, quen thuộc núi rừng, được một vị kỳ nhân
        nhận làm học trò và tu luyện nơi non xanh nước biếc. Vào thời buổi Tây
        Quang thành chịu sự áp bực của chế độ cũ, nhân dân sống lầm than, Lưu
        Quang đã lãnh đạo nhân dân lầm than, lập lại hòa bình, trật tự mới cho
        Tây Quang Thành. Ông trở thành một lãnh tụ vĩ đại ở Tây Quang Thành, là
        người đặt nền móng đầu tiên cho triều đại thịnh trị mới ở nơi đây. Với
        hiểu biết sâu rộng về thiên nhiên và muôn loài được truyền dạy từ thần
        nhân cùng khả năng chỉ huy thiên bẩm, Lưu Quang đã gây dựng nên một
        thành trì giàu mạnh, phát triển về kỹ thuật trồng trọt chăn nuôi, đồng
        thời sở hữu binh đoàn kỳ nhân dị sĩ bí ẩn nhất đại lục.
      </div>
      <LegionInformation />
      <FactionInformation />
    </div>
  );
};

export default BiographyInformation;
