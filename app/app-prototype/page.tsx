import type { Metadata } from "next";
import AppPrototype from "./app-prototype";

export const metadata: Metadata = {
  title: "Role-based App Prototype | Thailand Telepharmacy Platform",
  description:
    "Role-login application prototype for the Thailand Telepharmacy Platform.",
};

export default function AppPrototypePage() {
  return <AppPrototype />;
}
