interface HeaderItem {
  label: string;
  isImage: boolean;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

const HeaderItemMerchantTable: HeaderItem[] = [
  { label: "Mã giao dịch", isImage: false },
  { label: "Vật phẩm", isImage: false },
  { label: "Trạng thái", isImage: false },
  { label: "Thời gian", isImage: false },
];

export default HeaderItemMerchantTable;
