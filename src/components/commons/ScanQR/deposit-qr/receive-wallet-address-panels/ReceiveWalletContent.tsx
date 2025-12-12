import React from "react";

const ReceiveWalletContent = () => {
  return (
    <div>
      <p className="text-xl font-semibold text-white lg:text-3xl">
        New Deposit Wallet Address
      </p>
      <p className="my-5 text-xs !leading-relaxed text-neutral300 lg:text-sm">
        To continue using our services smoothly, we will provide each account
        with a new deposit wallet address. This helps ensure your transactions
        remain secure and accurately updated.
      </p>
      <p className="text-xs text-neutral300 lg:text-sm">
        Please read and confirm before receiving your wallet address
      </p>
      <div className="mt-6 lg:mt-10">
        <p className="text-xs font-semibold text-white lg:text-sm">
          By continuing, I confirm and agree that:
        </p>
        <ul className="mt-4 flex list-inside list-disc flex-col gap-5 text-xs !leading-relaxed text-white lg:text-sm">
          <li>
            The new wallet address will be used solely for depositing funds into
            our platform.
          </li>
          <li>
            I understand that providing accurate information is necessary to
            ensure the safety of my transactions.
          </li>
          <li>
            We are not responsible for any loss resulting from incorrect wallet
            information entered during deposits.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ReceiveWalletContent;
