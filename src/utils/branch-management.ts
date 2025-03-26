export const getStyleByFloor = (floorName: string) => {
  switch (floorName) {
    case "F1":
      return "bg-[#F0BDC0] text-[#6B0E01] border-[#C61B27]";

    case "F2":
      return "bg-[#F9ECFF] text-[#462056] border-[#462056]";
    case "F3":
      return "bg-[#BCD4FA] text-[#0A3A88] border-[#0D49AA]";
    case "F4":
      return "bg-[#E1F0E6] text-[#55966C] border-[#68B684]";
    case "F5":
      return "bg-[#D9DFE0] text-[#6B7F82] border-[#6B7F82]";
    default:
      return "bg-white text-black";
  }
};
