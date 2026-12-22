import type { Metadata } from "next";
import { AiAssistantLanding } from "@/components/AiAssistantLanding";

export const metadata: Metadata = {
  title: "Book with your AI assistant | SafeTrust",
  description:
    "Ask your AI assistant to find and reserve a SafeTrust stay. You approve the deposit, and it stays protected in escrow until check-in.",
};

export default function AiAssistantPage() {
  return <AiAssistantLanding />;
}
