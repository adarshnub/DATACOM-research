import type { Metadata } from "next";
import { TwistedPairProductDemo } from "@/components/TwistedPairProductDemo";

export const metadata: Metadata = {
  title: "Exposed Twisted Pair Cable 3D Demo - Datacom",
  description: "Inspect Datacom's exposed twisted-pair copper cable as an interactive 3D product display."
};

export default function TwistedPairDemoPage() {
  return <TwistedPairProductDemo />;
}
