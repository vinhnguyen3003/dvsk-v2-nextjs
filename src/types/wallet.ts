export interface IWalletState {
  availableCryptoWallets: Partial<
    Record<CryptoWalletName, IAvailableCryptoWalletItem>
  >;
  isCheckingCryptoWalletAvailability: boolean;
}

export enum CryptoWalletName {
  Deposit = "deposit",
  Withdraw = "withdraw",
}

export interface IAvailableCryptoWalletItem {
  available: boolean;
  walletName: CryptoWalletName;
  walletAddress?: string;
}
