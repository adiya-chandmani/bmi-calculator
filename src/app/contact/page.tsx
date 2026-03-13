import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Contact | BMI Calculator",
  description: "Contact information for the BMI calculator site.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <SiteShell>
      <main className="section">
        <div className="container prose-block">
          <h1>Contact</h1>
          <p>
            For feedback, corrections, or partnership questions, please reach out at <a href="mailto:hello@example.com">hello@example.com</a>.
          </p>
          <p>
            If you have a medical question about weight, nutrition, or health risk, please contact a qualified healthcare professional.
          </p>
        </div>
      </main>
    </SiteShell>
  );
}
