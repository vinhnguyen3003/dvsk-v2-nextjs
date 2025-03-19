interface HeaderItem {
  label: string;
  isImage: boolean;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

const HeaderItemMerchantTable: HeaderItem[] = [
  { label: "Trạng thái", isImage: false },
  { label: "Thời gian", isImage: false },
];

export default HeaderItemMerchantTable;
