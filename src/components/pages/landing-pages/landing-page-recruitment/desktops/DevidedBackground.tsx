import React from "react";

const DevidedBackground = () => {
  return (
    <div className="absolute left-0 top-0 flex h-full w-full">
      <div className="h-full w-[calc(50%-35px)] bg-[#512D38] transition-all duration-500 ease-in-out" />
      <div className="recruitment-devided-bg w-[70px]" />
      <div className="h-full w-[calc(50%-35px)] bg-[#1B4965] transition-all duration-500 ease-in-out" />
    </div>
  );
};

export default DevidedBackground;
