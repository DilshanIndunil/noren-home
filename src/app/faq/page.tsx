import React from "react";
import type { Metadata } from "next";
import { FaqClient } from "@/components/FaqClient";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about NOREN HOME solid hardwood construction, swatches, white-glove delivery, returns, and 5-year warranty.",
};

export default function FaqPage() {
  return <FaqClient />;
}
