import React from "react";
import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the NOREN HOME Minneapolis studio for swatch kits, sizing help, order support, or showroom visits.",
};

export default function ContactPage() {
  return <ContactClient />;
}
