"use client";

import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useLinkWallet } from "../../hook/useWallet";

export default function LinkWallet() {
  const {
    walletAddress,
    loading,
    linked,
    userId,
    code,
    handleChangeWalletAddress,
    handleLinkWallet,
    handleGetLinkWalletAccountProfile,
  } = useLinkWallet();

  return (
    <div className="flex items-center justify-center bg-gray-100">
      <div className="flex w-full max-w-sm flex-col gap-5 rounded-2xl bg-white p-6 shadow-md">
        <h2 className="text-xl font-bold">Link Wallet</h2>

        <Input
          name="walletAddress"
          value={walletAddress}
          placeholder="Enter your wallet address"
          className="w-full border-none bg-neutral-50 py-6"
          onChange={handleChangeWalletAddress}
        />

        <Button
          onClick={handleLinkWallet}
          loading={loading}
          className="w-full rounded-full bg-blue-500 py-6 text-base text-white hover:bg-blue-400"
        >
          {linked ? "Wallet Linked ✅" : "Link Wallet"}
        </Button>

        <Button
          onClick={handleGetLinkWalletAccountProfile}
          loading={loading}
          className="w-full rounded-full bg-green-500 py-6 text-base text-white hover:bg-green-400"
        >
          Get Wallet Account Profile
        </Button>

        {userId && code && (
          <div className="mt-4 w-full rounded-lg bg-gray-50 p-4 text-sm text-gray-700">
            <p>
              <strong>User ID:</strong> {userId}
            </p>
            <p>
              <strong>Code:</strong> {code}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
