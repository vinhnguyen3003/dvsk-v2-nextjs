"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { cn } from "@/utils";

const QRScan = ({
  value,
  className,
  qrCodeClassName,
}: {
  value: string;
  className?: string;
  qrCodeClassName?: string;
}) => {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    if (!value) return;

    QRCode.toDataURL(value, { width: 300, margin: 2 })
      .then((url) => setDataUrl(url))
      .catch((err) => {
        console.error("QR gen error: ", err);
      });
  }, [value]);

  return (
    <div
      className={cn(
        "bg-primary-white flex h-[146px] w-[146px] flex-shrink-0 items-center justify-center",
        className,
      )}
    >
      {!dataUrl ? null : (
        <Image
          src={dataUrl}
          alt="QR address"
          height={128}
          width={128}
          unoptimized
          className={cn(
            "aspect-auto h-auto w-full lg:max-w-32",
            qrCodeClassName,
          )}
        />
      )}
    </div>
  );
};

export default QRScan;
