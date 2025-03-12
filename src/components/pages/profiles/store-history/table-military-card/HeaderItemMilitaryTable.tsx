interface HeaderItem {
  label: string;
  isImage: boolean;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

const HeaderItemMilitaryTable: HeaderItem[] = [
  { label: "Mã giao dịch", isImage: false },
  { label: "Vật phẩm", isImage: false },
  {
    label: "Số lượng",
    isImage: true,
    imageUrl: "/assets/images/ruby.png",
    imageAlt: "icon",
    imageWidth: 10,
    imageHeight: 10,
  },
  { label: "Trạng thái", isImage: false },
  { label: "Thời gian", isImage: false },
];

export default HeaderItemMilitaryTable;
