import type { Metadata } from "next";
import { BmiCalculator } from "@/components/BmiCalculator";
import { SiteShell } from "@/components/SiteShell";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bmi-calculator.vercel.app";

export const metadata: Metadata = {
  title: "BMI Calculator | Calculate Your Body Mass Index Online",
  description:
    "Free BMI calculator with metric and imperial units. Check your body mass index, review healthy BMI ranges, and learn the BMI formula and its limitations.",
  alternates: {
    canonical: "/",
  },
};

const faqs = [
  {
    question: "What is BMI?",
    answer:
      "BMI stands for body mass index. It is a simple ratio of weight to height used to screen for weight categories in adults.",
  },
  {
    question: "How do you calculate BMI?",
    answer:
      "In metric units, BMI = weight in kilograms divided by height in meters squared. In imperial units, BMI = 703 × weight in pounds ÷ height in inches squared.",
  },
  {
    question: "Is BMI always accurate?",
    answer:
      "No. BMI is useful for screening, but it does not measure body fat directly and may not reflect muscle mass, age, sex, or health conditions.",
  },
  {
    question: "What is a healthy BMI range?",
    answer:
      "For many adults, a BMI between 18.5 and 24.9 is considered a healthy range. Individual health needs can vary.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Fast, free, and mobile-friendly</p>
              <h1>BMI Calculator for quick body mass index checks</h1>
              <p className="lead">
                Use this free BMI calculator to estimate your body mass index in seconds. Switch between metric and imperial units, review BMI categories, and learn what the result actually means.
              </p>
              <div className="hero-actions">
                <a className="button-primary" href="#calculator">
                  Try the calculator
                </a>
                <a className="button-secondary" href="#learn-more">
                  Learn about BMI
                </a>
              </div>
              <ul className="trust-list" aria-label="Tool highlights">
                <li>No signup</li>
                <li>Works on phone and desktop</li>
                <li>Metric and imperial support</li>
              </ul>
            </div>
            <div id="calculator">
              <BmiCalculator />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container info-grid">
            <article className="card">
              <h2>What is BMI?</h2>
              <p>
                BMI, or body mass index, is a quick screening number based on height and weight. Clinicians and researchers use it because it is simple, cheap, and easy to compare across large groups.
              </p>
            </article>
            <article className="card">
              <h2>BMI formula</h2>
              <p>
                Metric: weight (kg) ÷ height (m²). Imperial: 703 × weight (lb) ÷ height (in²). This calculator handles the math automatically.
              </p>
            </article>
            <article className="card">
              <h2>Healthy BMI ranges</h2>
              <p>
                Common adult categories are underweight below 18.5, healthy weight 18.5–24.9, overweight 25–29.9, and obesity 30 or higher.
              </p>
            </article>
          </div>
        </section>

        <section className="section alt" id="learn-more">
          <div className="container prose-block">
            <h2>How to use a BMI calculator</h2>
            <p>
              Enter your height and weight, choose the right unit system, and review the result. If you use feet and inches, include both values for a more accurate estimate. BMI is best used as a first-pass indicator, not a full health diagnosis.
            </p>
            <h2>What BMI can and cannot tell you</h2>
            <p>
              BMI can help flag whether a person may be outside a common weight range for their height. It cannot tell you body composition, fitness level, muscle mass, or fat distribution. Athletes, older adults, and some ethnic groups may need a more individualized interpretation.
            </p>
            <h2>When to talk to a professional</h2>
            <p>
              If your BMI falls outside the healthy range, or if you have concerns about nutrition, weight change, or chronic disease risk, talk with a doctor or registered dietitian. They can combine BMI with waist measurements, lab work, and medical history.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container faq-list">
            <h2>Frequently asked questions</h2>
            {faqs.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "BMI Calculator",
            url: siteUrl,
          }),
        }}
      />
    </SiteShell>
  );
}
