"use client";

import VerificationWaitingPageContent from "@/components/pages/verification-waiting/VerificationWaitingPageContent";
import { Suspense } from "react";

export default function VerificationWaitingPage() {
  return (
    <Suspense fallback={<></>}>
      <VerificationWaitingPageContent />
    </Suspense>
  );
}
