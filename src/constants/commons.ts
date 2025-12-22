export const GET_STATIC_IMAGE_URL = process.env.NEXT_PUBLIC_STATIC_IMAGE_URL;
export const GET_STATIC_SCAN_URL = process.env.NEXT_PUBLIC_SCAN_URL;
export const GET_STATIC_VNC_SCAN_URL = process.env
  .NEXT_PUBLIC_VNC_SCAN_URL as string;
export const GET_STATIC_VNC_RPC_URL = process.env
  .NEXT_PUBLIC_VNC_RPC_URL as string;
export const isProduction = process.env.NEXT_PUBLIC_DEV === "production";

export const MEDIA_QUERY = {
  MOBILE: 640,
  TABLET: 768,
  DESKTOP_LAPTOP: 1028,
  BIG_SCREEN: 1280,
  LARGE_SCREEN: 1920,
};

export const VIE_CHAR_MAP = {
  á: "a",
  à: "a",
  ả: "a",
  ã: "a",
  ạ: "a",
  ă: "a",
  ắ: "a",
  ằ: "a",
  ẳ: "a",
  ẵ: "a",
  ặ: "a",
  â: "a",
  ấ: "a",
  ầ: "a",
  ẩ: "a",
  ẫ: "a",
  ậ: "a",
  đ: "d",
  é: "e",
  è: "e",
  ẻ: "e",
  ẽ: "e",
  ẹ: "e",
  ê: "e",
  ế: "e",
  ề: "e",
  ể: "e",
  ễ: "e",
  ệ: "e",
  í: "i",
  ì: "i",
  ỉ: "i",
  ĩ: "i",
  ị: "i",
  ó: "o",
  ò: "o",
  ỏ: "o",
  õ: "o",
  ọ: "o",
  ô: "o",
  ố: "o",
  ồ: "o",
  ổ: "o",
  ỗ: "o",
  ộ: "o",
  ơ: "o",
  ớ: "o",
  ờ: "o",
  ở: "o",
  ỡ: "o",
  ợ: "o",
  ú: "u",
  ù: "u",
  ủ: "u",
  ũ: "u",
  ụ: "u",
  ư: "u",
  ứ: "u",
  ừ: "u",
  ử: "u",
  ữ: "u",
  ự: "u",
  ý: "y",
  ỳ: "y",
  ỷ: "y",
  ỹ: "y",
  ỵ: "y",
};

export const TOAST_STATUS = {
  SUCCESS: "success",
  ERROR: "error",
  INFO: "info",
  MESSAGE: "message",
};

export const GIFTBOX_CLOCKED_COUNTDOWN_TIME = 5 * 60 * 1000;
export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_DISPLAY_PAGINATION = 10;
export const DEFAULT_PAGE_SIZE_MOBILE = 5;
export const DEFAULT_SORT = "-createdAt";
export const DEFAULT_INIT_TABLE_RESPONSE = {
  rows: [],
  limit: DEFAULT_PAGE_SIZE,
  total: 0,
  offset: 0,
};
export const DEFAULT_NETWORK = "vnc";
export const EMPTY_DISPLAY_PATTERN = "---";
export const DEFAULT_PARTNER = "vnc";
export const HIGHLIGHTED_PATHS = ["/home", "/plotline"];
export const IS_CONNECTING_WALLET = "isConnecting";
export const USDV_TO_RUBY_EXCHANGE_RATE = 1;
