import { Suspense } from "react";
import PaymentClient from "./PaymentClient";
import { PageLoader } from "@/components/ui/kit";

export const metadata = { title: "Go Premium | PromptCraft" };

export default function PaymentPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <PaymentClient />
    </Suspense>
  );
}
