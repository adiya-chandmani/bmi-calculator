import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Privacy Policy | BMI Calculator",
  description: "Privacy policy for the BMI calculator site.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <main className="section">
        <div className="container prose-block">
          <h1>Privacy Policy</h1>
          <p>This site is designed to be lightweight and privacy-friendly.</p>
          <p>
            The BMI calculator runs client-side in your browser. Height and weight values entered into the calculator are not stored by the calculator itself.
          </p>
          <p>
            Basic hosting logs may be collected by the hosting provider for security and operational purposes. If analytics are added later, this page will be updated.
          </p>
        </div>
      </main>
    </SiteShell>
  );
}
