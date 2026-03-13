import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "About | BMI Calculator",
  description: "Learn what this BMI calculator is for, how it works, and how to interpret the result responsibly.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <SiteShell>
      <main className="section">
        <div className="container prose-block">
          <h1>About this BMI calculator</h1>
          <p>
            This site was built to provide a fast, clear, and accessible BMI calculator for everyday use. It focuses on a simple experience: calculate your result quickly, understand the common BMI ranges, and learn the limits of the metric.
          </p>
          <p>
            The calculator works entirely in the browser. That means your inputs stay on your device and the tool remains quick on both desktop and mobile.
          </p>
        </div>
      </main>
    </SiteShell>
  );
}
