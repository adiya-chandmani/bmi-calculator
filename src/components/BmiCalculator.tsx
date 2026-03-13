"use client";

import { useMemo, useState } from "react";

type UnitSystem = "metric" | "imperial";

const categories = [
  { name: "Underweight", min: 0, max: 18.5, color: "#0f766e" },
  { name: "Healthy weight", min: 18.5, max: 25, color: "#15803d" },
  { name: "Overweight", min: 25, max: 30, color: "#b45309" },
  { name: "Obesity", min: 30, max: Infinity, color: "#b91c1c" },
];

function getCategory(bmi: number) {
  return categories.find((category) => bmi >= category.min && bmi < category.max) ?? categories[0];
}

export function BmiCalculator() {
  const [unit, setUnit] = useState<UnitSystem>("metric");
  const [heightCm, setHeightCm] = useState("170");
  const [weightKg, setWeightKg] = useState("70");
  const [heightFt, setHeightFt] = useState("5");
  const [heightIn, setHeightIn] = useState("7");
  const [weightLb, setWeightLb] = useState("154");

  const result = useMemo(() => {
    if (unit === "metric") {
      const height = Number(heightCm);
      const weight = Number(weightKg);

      if (!height || !weight || height <= 0 || weight <= 0) return null;
      const bmi = weight / (height / 100) ** 2;
      return bmi;
    }

    const feet = Number(heightFt);
    const inches = Number(heightIn);
    const pounds = Number(weightLb);
    const totalInches = feet * 12 + inches;

    if (!totalInches || !pounds || totalInches <= 0 || pounds <= 0) return null;
    return (703 * pounds) / totalInches ** 2;
  }, [heightCm, heightFt, heightIn, unit, weightKg, weightLb]);

  const bmi = result ? Number(result.toFixed(1)) : null;
  const category = bmi ? getCategory(bmi) : null;

  return (
    <section className="calculator card" aria-labelledby="bmi-calculator-heading">
      <div className="calculator-header">
        <div>
          <p className="eyebrow">Free tool</p>
          <h2 id="bmi-calculator-heading">BMI Calculator</h2>
          <p>Enter your height and weight to estimate your body mass index instantly.</p>
        </div>
        <div className="segmented" role="tablist" aria-label="Measurement system">
          <button
            type="button"
            className={unit === "metric" ? "active" : ""}
            onClick={() => setUnit("metric")}
            aria-pressed={unit === "metric"}
          >
            Metric
          </button>
          <button
            type="button"
            className={unit === "imperial" ? "active" : ""}
            onClick={() => setUnit("imperial")}
            aria-pressed={unit === "imperial"}
          >
            Imperial
          </button>
        </div>
      </div>

      {unit === "metric" ? (
        <div className="form-grid">
          <label>
            <span>Height (cm)</span>
            <input type="number" min="50" inputMode="decimal" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} />
          </label>
          <label>
            <span>Weight (kg)</span>
            <input type="number" min="10" inputMode="decimal" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} />
          </label>
        </div>
      ) : (
        <div className="form-grid form-grid-imperial">
          <label>
            <span>Height (ft)</span>
            <input type="number" min="1" inputMode="numeric" value={heightFt} onChange={(e) => setHeightFt(e.target.value)} />
          </label>
          <label>
            <span>Height (in)</span>
            <input type="number" min="0" max="11" inputMode="numeric" value={heightIn} onChange={(e) => setHeightIn(e.target.value)} />
          </label>
          <label>
            <span>Weight (lb)</span>
            <input type="number" min="22" inputMode="decimal" value={weightLb} onChange={(e) => setWeightLb(e.target.value)} />
          </label>
        </div>
      )}

      <div className="result-panel" aria-live="polite">
        <div>
          <p className="result-label">Your BMI</p>
          <p className="result-value">{bmi ?? "—"}</p>
        </div>
        <div>
          <p className="result-label">Category</p>
          <p className="result-category" style={category ? { color: category.color } : undefined}>
            {category?.name ?? "Add valid numbers"}
          </p>
        </div>
      </div>

      <div className="range-list" aria-label="BMI ranges">
        {categories.map((item) => (
          <div key={item.name} className={`range-item ${category?.name === item.name ? "selected" : ""}`}>
            <span>{item.name}</span>
            <strong>{item.max === Infinity ? `${item.min}+` : `${item.min}–${item.max - 0.1}`}</strong>
          </div>
        ))}
      </div>

      <p className="helper-text">
        BMI is a screening tool, not a diagnosis. It does not directly measure body fat, muscle mass, or overall health.
      </p>
    </section>
  );
}
