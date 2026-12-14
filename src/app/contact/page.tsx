import type { Metadata } from "next";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project conversation with DualTech Labs engineering leadership for custom software, AI systems, product design, or cloud architecture.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | DUALTECH LABS",
    description:
      "Start a project conversation with DualTech Labs engineering leadership.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
