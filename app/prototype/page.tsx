import type { Metadata } from "next";
import PrototypeApp from "./prototype-app";

export const metadata: Metadata = {
  title: "Prototype | Thailand Telepharmacy Platform",
  description:
    "Interactive product prototype for the Thailand Telepharmacy Platform.",
};

export default function PrototypePage() {
  return <PrototypeApp />;
}
