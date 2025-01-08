export interface IGiftboxState {
  giftboxData?: IGiftboxData;
}

export interface IGiftboxForData {
  giftboxData?: IGiftboxData;
}

export interface IGiftboxData {
  giftboxStatuses: {
    available: Array<number>;
    completed: Array<number>;
    locked: Array<number>;
  };
  isUserLocked: boolean;
  userGiftbox: {
    completed: Array<number>;
  };
}
