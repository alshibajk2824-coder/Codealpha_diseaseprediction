/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FAQTab() {
  const [openId, setOpenId] = useState<number | null>(1);

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: "How does the DermAI skin classification model work?",
      answer: "DermAI leverages a hybrid deep-learning paradigm. The core engine utilizes a multi-layer Convolutional Neural Network (CNN) architecture trained on 4,850 biopsy-verified clinical skin lesion images. If configured with a Google Gemini API Key, the system upgrades analysis to multimodal vision models to run comprehensive diagnostic screenings, cross-referencing dermoscopic color hues, borders, and lesion textures with standard pathological classes."
    },
    {
      id: 2,
      question: "Which skin diseases are currently supported?",
      answer: "DermAI currently classifies five distinct categories: Acne Vulgaris, Atopic Dermatitis (Eczema), Psoriasis Vulgaris, Tinea Corporis (Ringworm), and Healthy (Eudermic) skin. The CNN pipeline yields high class-specific sensitivity and specificity for each group."
    },
    {
      id: 3,
      question: "What is the accuracy of the neural network?",
      answer: "The underlying TensorFlow/Keras CNN architecture achieves a 94.8% validation accuracy (Top-1 classification) on standardized test cohorts. The Gemini multimodal vision enhancement operates with high contextual intelligence, providing medically rigorously checked symptom correlations."
    },
    {
      id: 4,
      question: "Are my uploaded lesion photos stored securely?",
      answer: "Yes, security and confidentiality are prioritized. All image analysis is processed server-side. Photos are tied directly to your authenticated user account in the database (database.json) for historical analytics, and you can permanently delete any scan record from the server dashboard at any time."
    },
    {
      id: 5,
      question: "What photo conditions are optimal for accurate scanning?",
      answer: "For maximum CNN classification certainty, ensure the lesion photo is taken in bright, natural lighting. Center the skin patch, minimize motion blur, and avoid angled shadows or extreme close-ups that prevent the model from analyzing neighboring healthy skin borders."
    }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <HelpCircle className="h-8 w-8 text-indigo-600 dark:text-indigo-400 mx-auto" />
        <h2 className="font-display font-extrabold text-3xl text-slate-900 dark:text-white">Frequently Asked Questions</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Answers to technical and medical questions regarding DermAI.</p>
      </div>

      {/* Accordions */}
      <div className="space-y-4">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="bg-white dark:bg-gray-950 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden transition-all duration-200 shadow-sm"
            >
              <button
                id={`btn-faq-${faq.id}`}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full text-left p-5 flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-900/40 transition-colors"
              >
                <span className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white pr-4">
                  {faq.question}
                </span>
                <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform duration-200 shrink-0 ${
                  isOpen ? "rotate-180" : ""
                }`} />
              </button>

              <div className={`transition-all duration-300 ease-in-out overflow-hidden ${
                isOpen ? "max-h-[300px] border-t border-gray-100 dark:border-gray-900 p-5" : "max-h-0"
              }`}>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
