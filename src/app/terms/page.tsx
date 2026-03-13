import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Terms of Use | BMI Calculator",
  description: "Terms of use for the BMI calculator site.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <SiteShell>
      <main className="section">
        <div className="container prose-block">
          <h1>Terms of Use</h1>
          <p>
            This website is provided for general informational and educational purposes only. It is not medical advice and should not replace professional evaluation or treatment.
          </p>
          <p>
            By using this site, you agree that the information is provided as-is without warranties of any kind.
          </p>
        </div>
      </main>
    </SiteShell>
  );
}
