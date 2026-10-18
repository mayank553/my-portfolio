import { notFound } from "next/navigation";
import DevHelmet from "./DevHelmet";

// Development-only: renders the helmet alone on a transparent page so
// scripts/helmet-fallback.mjs can capture /public/helmet-fallback.webp.
export const metadata = { robots: { index: false } };

export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return <DevHelmet />;
}
