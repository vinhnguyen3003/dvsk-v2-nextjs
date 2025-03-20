interface HeaderItem {
  label: string;
  isImage: boolean;
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

const HeaderItemChestTable: HeaderItem[] = [
  { label: "Thời gian", isImage: false },
  {
    label: "Trạng thái",
    isImage: false,
  },
  { label: "Tình trạng rương", isImage: false },
];

export default HeaderItemChestTable;
