import { Suspense } from "react";
import AllPromptsClient from "./AllPromptsClient";
import { PageLoader } from "@/components/ui/kit";

export const metadata = { title: "All Prompts | PromptCraft" };

export default function AllPromptsPage() {
  // useSearchParams needs a Suspense boundary
  return (
    <Suspense fallback={<PageLoader />}>
      <AllPromptsClient />
    </Suspense>
  );
}
