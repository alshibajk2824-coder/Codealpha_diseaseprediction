/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, ChevronRight, HelpCircle, Activity, Info, AlertTriangle, ShieldCheck } from "lucide-react";

interface ConditionInfo {
  name: string;
  badgeColor: string;
  borderColor: string;
  bgGrad: string;
  icon: React.ReactNode;
  summary: string;
  symptoms: string[];
  precautions: string[];
  dermatologistAdvice: string;
}

export default function DiseaseInfoTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDisease, setSelectedDisease] = useState<string>("Acne");

  const diseases: ConditionInfo[] = [
    {
      name: "Acne",
      badgeColor: "bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-400 border-amber-200 dark:border-amber-800",
      borderColor: "border-amber-500",
      bgGrad: "from-amber-500/10 to-orange-500/5",
      icon: <Info className="h-5 w-5 text-amber-600 dark:text-amber-400" />,
      summary: "Acne Vulgaris is a chronic inflammatory dermatosis of the pilosebaceous unit, commonly presenting as open/closed comedones (blackheads/whiteheads), inflammatory papules, pustules, nodules, or cysts.",
      symptoms: [
        "Symmetrical distribution on face, forehead, chest, upper back, and shoulders.",
        "Comedones (blackheads and whiteheads) indicating follicular obstruction.",
        "Erythematous papules and pustules (pimples) pointing to secondary bacterial colonization.",
        "Deep, painful nodulocystic lesions which carry a high risk of scarring."
      ],
      precautions: [
        "Perform mild facial cleansing twice daily with a soap-free, non-comedogenic cleanser.",
        "Strictly avoid skin manipulation (picking, popping, or squeezing lesions) to limit dermal scarring.",
        "Select only oil-free, non-comedogenic cosmetics, moisturizers, and sunscreen formulations.",
        "Maintain regular scalp hygiene, especially if hair is naturally oily."
      ],
      dermatologistAdvice: "Medical assessment is highly recommended if symptoms are severe, form painful cystic nodules, cause psychosocial distress, or display active post-inflammatory hyperpigmentation/scarring."
    },
    {
      name: "Eczema",
      badgeColor: "bg-rose-100 dark:bg-rose-950/40 text-rose-800 dark:text-rose-400 border-rose-200 dark:border-rose-800",
      borderColor: "border-rose-500",
      bgGrad: "from-rose-500/10 to-pink-500/5",
      icon: <AlertTriangle className="h-5 w-5 text-rose-600 dark:text-rose-400" />,
      summary: "Atopic Dermatitis (Eczema) is an itchy, chronic inflammatory skin disorder characterized by cutaneous barrier dysfunction, immune dysregulation, and an intense 'itch-scratch cycle'.",
      symptoms: [
        "Severe, intense pruritus (itching) that often exacerbates at night.",
        "Erythematous, ill-defined patches, scaling, or dry, cracked skin textures.",
        "Vesicles that may exude serous fluid and crust over when scratched.",
        "Lichenification (thickened, leathery skin lines) due to chronic rubbing/scratching."
      ],
      precautions: [
        "Apply rich, ceramide-based emollients or dense ointments at least twice daily.",
        "Take brief, lukewarm showers or baths; immediately seal moisture post-bath ('soak and smear').",
        "Avoid triggers such as synthetic wool clothing, fragrances, strong laundry detergents, and extreme temperature changes.",
        "Maintain a clean, allergen-reduced indoor environment."
      ],
      dermatologistAdvice: "Seek professional help if the condition prevents sleep, shows signs of secondary bacterial infection (yellow crusting, warmth, localized pain), or if over-the-counter moisturizers fail to provide relief."
    },
    {
      name: "Psoriasis",
      badgeColor: "bg-purple-100 dark:bg-purple-950/40 text-purple-800 dark:text-purple-400 border-purple-200 dark:border-purple-800",
      borderColor: "border-purple-500",
      bgGrad: "from-purple-500/10 to-indigo-500/5",
      icon: <HelpCircle className="h-5 w-5 text-purple-600 dark:text-purple-400" />,
      summary: "Psoriasis Vulgaris is a T-cell mediated autoimmune inflammatory disorder characterized by hyperproliferation of keratinocytes, resulting in well-demarcated plaques covered with silvery scales.",
      symptoms: [
        "Symmetric, sharply demarcated erythematous plaques topped with dry, silvery-white scales.",
        "Common distribution over extensor surfaces (elbows, knees), scalp, and lower back.",
        "Auspitz Sign (pinpoint bleeding when scales are gently removed).",
        "Frequent nail involvement, presenting as pitting, crumbling, or nail plate discoloration."
      ],
      precautions: [
        "Apply dense, hydrating ointments or oils daily to keep plaques soft and reduce flaking.",
        "Avoid triggering events: physical trauma (Koebner phenomenon), stress, smoking, and heavy alcohol use.",
        "Expose plaques to controlled, safe amounts of natural sunlight.",
        "Use gentle, tar-based or soothing coal shampoos if scalp plaques are present."
      ],
      dermatologistAdvice: "A dermatologist's evaluation is critical for custom topical, systemic, biological, or phototherapy (UVB) regimens, especially if plaques cover a significant surface area or are associated with joint pain (psoriatic arthritis)."
    },
    {
      name: "Ringworm",
      badgeColor: "bg-orange-100 dark:bg-orange-950/40 text-orange-800 dark:text-orange-400 border-orange-200 dark:border-orange-800",
      borderColor: "border-orange-500",
      bgGrad: "from-orange-500/10 to-amber-500/5",
      icon: <Activity className="h-5 w-5 text-orange-600 dark:text-orange-400" />,
      summary: "Tinea Corporis (Ringworm) is a superficial dermatophyte fungal infection of the skin. It is characterized by an active expanding red border and central scaling, presenting in a ring-like pattern.",
      symptoms: [
        "Annular, erythematous patch with an active, slightly elevated, scaly border.",
        "Centrifugal expansion (gradual spreading outwards) leaving a clearer, healed center.",
        "Moderate to severe localized pruritus (itching) or burning sensations.",
        "Occasional small vesicles along the active margin."
      ],
      precautions: [
        "Keep the affected skin meticulously dry, clean, and well-ventilated.",
        "Apply recommended over-the-counter or prescription topical antifungal creams continuously.",
        "Avoid sharing personal towels, bedding, hairbrushes, clothing, or footwear.",
        "Regularly wash clothing and linens in hot water to eliminate fungal spores."
      ],
      dermatologistAdvice: "Consult a clinician if lesions do not show visible improvement after 10-14 days of topical OTC antifungals, if the rash spreads quickly across multiple areas, or if it involves the scalp or beard."
    },
    {
      name: "Healthy Skin",
      badgeColor: "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800",
      borderColor: "border-emerald-500",
      bgGrad: "from-emerald-500/10 to-teal-500/5",
      icon: <ShieldCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
      summary: "Eudermic (Healthy) Skin represents a state of optimal hydration, balanced sebum production, and an intact skin barrier, successfully shielding the body from external pathogens and allergens.",
      symptoms: [
        "Soft, smooth texture with uniform, balanced hydration.",
        "Even melanin distribution and natural glow without active erythema or scales.",
        "Intact skin elasticity and absence of active inflammatory papules or pustules."
      ],
      precautions: [
        "Apply a broad-spectrum, high-protection sunscreen (SPF 30+) daily, regardless of weather conditions.",
        "Consume a nutrient-rich, anti-inflammatory diet and drink adequate water daily.",
        "Follow a simplified, non-irritating, pH-balanced cleansing and moisturizing routine.",
        "Avoid over-exfoliation and excessive product layering that can stress the skin barrier."
      ],
      dermatologistAdvice: "Regular check-ups are recommended. Always consult a dermatologist immediately if you notice any changes in moles (ABCD criteria: Asymmetry, Border, Color, Diameter), new bleeding nodules, or non-healing sores."
    }
  ];

  const filteredDiseases = diseases.filter((d) =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeDisease = diseases.find((d) => d.name === selectedDisease) || diseases[0];

  return (
    <div className="space-y-8">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-gray-900 dark:text-white">Supported Skin Conditions Reference</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Detailed overview of diseases classified by DermAI.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search skin conditions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-gray-950 text-slate-900 dark:text-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-150"
          />
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Disease List */}
        <div className="lg:col-span-4 space-y-3">
          {filteredDiseases.map((disease) => (
            <button
              key={disease.name}
              id={`btn-info-${disease.name.replace(/\s+/g, "-")}`}
              onClick={() => setSelectedDisease(disease.name)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group ${
                selectedDisease === disease.name
                  ? `bg-white dark:bg-gray-950 border-indigo-500/30 dark:border-indigo-500/20 shadow-md`
                  : "bg-slate-50/50 dark:bg-slate-900/50 border-slate-100 dark:border-slate-800/80 hover:bg-white dark:hover:bg-gray-950"
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg border ${disease.badgeColor}`}>
                  {disease.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-slate-900 dark:text-white">{disease.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{disease.summary}</p>
                </div>
              </div>
              <ChevronRight className={`h-4 w-4 text-slate-400 group-hover:text-indigo-600 transition-transform duration-200 ${
                selectedDisease === disease.name ? "translate-x-1" : ""
              }`} />
            </button>
          ))}

          {filteredDiseases.length === 0 && (
            <div className="text-center py-8 text-gray-400">
              No matching skin conditions found.
            </div>
          )}
        </div>

        {/* Right Side: Detailed Focus Panel */}
        <div className="lg:col-span-8 bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
          {/* Header */}
          <div className={`p-6 bg-gradient-to-r ${activeDisease.bgGrad} border-b border-gray-100 dark:border-gray-900`}>
            <div className="flex items-center justify-between mb-3">
              <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${activeDisease.badgeColor}`}>
                Dermatology Reference
              </span>
              <span className="text-xs font-mono text-gray-400 dark:text-gray-500">ICD-10 Class</span>
            </div>
            <h3 className="font-display font-bold text-3xl text-gray-900 dark:text-white">{activeDisease.name}</h3>
          </div>

          <div className="p-6 space-y-6">
            {/* Clinical Summary */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Clinical Pathology</h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeDisease.summary}
              </p>
            </div>

            {/* Grid for Symptoms & Precautions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100 dark:border-gray-900">
              {/* Symptoms */}
              <div className="space-y-3">
                <h5 className="font-bold text-sm text-slate-900 dark:text-white">Primary Symptoms</h5>
                <ul className="space-y-2">
                  {activeDisease.symptoms.map((sym, i) => (
                    <li key={i} className="flex items-start space-x-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full shrink-0 mt-1.5" />
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Precautions */}
              <div className="space-y-3">
                <h5 className="font-bold text-sm text-gray-900 dark:text-white">Self-Care Precautions</h5>
                <ul className="space-y-2">
                  {activeDisease.precautions.map((prec, i) => (
                    <li key={i} className="flex items-start space-x-2 text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                      <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full shrink-0 mt-1.5" />
                      <span>{prec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
