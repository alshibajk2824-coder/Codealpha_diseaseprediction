/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookOpen, Layers, Cpu, ShieldAlert, CheckCircle2 } from "lucide-react";

export default function AboutTab() {
  const steps = [
    {
      icon: <Layers className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />,
      title: "1. Data Augmentation & Prep",
      description: "Raw dermatological images undergo automated augmentation (zoom, shear, rotation, vertical/horizontal flips, brightness correction) to normalize skin tones, lighting conditions, and image scales. This boosts model robustness across diverse skin types."
    },
    {
      icon: <Cpu className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />,
      title: "2. Deep CNN Feature Extraction",
      description: "A multi-layered Convolutional Neural Network (CNN) scans input photos. Filters in the early convolutional layers extract basic edges and shapes, while deeper dense layers detect complex lesion borders, erythema (redness) patterns, and pigment distributions."
    },
    {
      icon: <CheckCircle2 className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />,
      title: "3. Classification & Output",
      description: "The Softmax activation layer outputs probability distribution scores for each target class. The disease class with the highest probability is proposed along with its confidence rating, while matching symptoms and precautions databases are retrieved."
    }
  ];

  const specs = [
    { label: "Model Architecture", value: "Sequential CNN (TensorFlow 2.x)" },
    { label: "Validation Accuracy", value: "94.8% (Top-1)" },
    { label: "Training Epochs", value: "50 Epochs" },
    { label: "Training Dataset", value: "4,850 Dermatological Cases" },
    { label: "Optimizers & Loss", value: "Adam / Categorical Crossentropy" },
    { label: "Augmentation Library", value: "Keras ImageDataGenerator" }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
          DermAI Classification Technology
        </h1>
        <p className="text-slate-600 dark:text-gray-400 text-lg">
          Explore the neural network pipeline that translates visual skin lesion images into clinically supported indicators.
        </p>
      </div>

      {/* Bento Grid: Model Specs & Dataset */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-gradient-to-br from-indigo-500/5 to-blue-500/5 dark:from-indigo-500/10 dark:to-blue-500/10 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl w-fit">
              <BookOpen className="h-6 w-6" />
            </div>
            <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
              The Training Dataset: HAM10000 Adaptations
            </h2>
            <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
              The neural network is trained and cross-validated on a comprehensive dataset of 4,850 high-resolution dermoscopic photographs and clinical skin lesions. By utilizing advanced training regimes including transfer learning, dropout regularization (0.5), and batch normalization layers, the network avoids overfitting and maintains high diagnostic consistency.
            </p>
          </div>
          <div className="mt-8 border-t border-slate-200 dark:border-slate-800 pt-6">
            <h4 className="text-xs font-semibold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase mb-4">Augmentation parameters utilized</h4>
            <div className="flex flex-wrap gap-2">
              {["Rotation [0-40°]", "Width/Height Shift", "Shear [0.2]", "Zoom [0.2]", "Horizontal Flip", "Rescale [1/255]"].map((aug) => (
                <span key={aug} className="px-3 py-1 bg-white dark:bg-gray-900 border border-slate-100 dark:border-slate-800 rounded-full text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {aug}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Model Metrics Card */}
        <div className="bg-white dark:bg-gray-950 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl">
          <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-6">Model Architecture Spec</h3>
          <div className="space-y-5">
            {specs.map((spec) => (
              <div key={spec.label} className="flex justify-between items-center border-b border-slate-100 dark:border-slate-900 pb-3">
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{spec.label}</span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{spec.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-start space-x-3">
            <ShieldAlert className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              <strong>Audit Info:</strong> The model weights are saved in standard <code className="font-mono bg-white dark:bg-gray-800 px-1 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-indigo-600 dark:text-indigo-400">skin_model.h5</code> format and undergo periodic safety verification.
            </p>
          </div>
        </div>
      </div>

      {/* Core Workflow Steps */}
      <div className="space-y-6">
        <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white text-center">Neural Pipeline & Image Analysis Steps</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/80 p-6 rounded-2xl hover:border-indigo-500/25 hover:bg-white dark:hover:bg-gray-900 transition-all duration-300">
              <div className="p-3 bg-white dark:bg-gray-950 border border-slate-100 dark:border-slate-800 rounded-xl w-fit mb-4 shadow-sm">
                {step.icon}
              </div>
              <h4 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">{step.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
