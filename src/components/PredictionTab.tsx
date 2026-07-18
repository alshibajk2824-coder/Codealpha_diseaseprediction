/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { Upload, FileImage, ShieldAlert, CheckCircle, RefreshCw, AlertCircle, HelpCircle, Activity } from "lucide-react";
import { Prediction, User } from "../types.js";
import { AppApi } from "../lib/api.js";

interface PredictionTabProps {
  currentUser: User | null;
  onOpenAuth: (mode: "login" | "register") => void;
  onSuccessPrediction: () => void; // Trigger callback to refresh stats/history
}

export default function PredictionTab({
  currentUser,
  onOpenAuth,
  onSuccessPrediction,
}: PredictionTabProps) {
  const [dragActive, setDragActive] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<Prediction | null>(null);

  // Simulation disease selection state for demonstration
  const [simulatedDisease, setSimulatedDisease] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Validate and read file
  const handleFile = (file: File) => {
    setErrorMsg(null);
    setPrediction(null);

    // Validate type
    const validTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (!validTypes.includes(file.type)) {
      setErrorMsg("Invalid file format. Please upload a JPG, JPEG, or PNG image.");
      return;
    }

    // Validate size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg("File is too large. Please upload an image under 10MB.");
      return;
    }

    setImageFile(file);

    // Read file for preview (base64)
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setImagePreview(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  // Submit image to AI backend
  const handleAnalyze = async () => {
    if (!imagePreview || !imageFile) return;

    if (!currentUser) {
      setErrorMsg("Please register or log in first to analyze skin lesions and save them to your medical history database.");
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const response = await AppApi.predict(
        imagePreview,
        imageFile.name,
        simulatedDisease || undefined
      );

      if (response.success && response.prediction) {
        setPrediction(response.prediction);
        onSuccessPrediction(); // Refresh stats and history tables
      } else {
        setErrorMsg(response.message || "An error occurred during AI analysis. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Unable to connect to the analysis backend. Please make sure the server is online.");
    } finally {
      setIsLoading(false);
    }
  };

  // Reset uploader
  const handleReset = () => {
    setImageFile(null);
    setImagePreview(null);
    setPrediction(null);
    setErrorMsg(null);
    setSimulatedDisease("");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Drag & Drop Scanner */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 p-6 rounded-2xl shadow-sm">
            <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-4">Lesion Image Scanner</h3>

            {/* Drag & Drop Box */}
            {!imagePreview ? (
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={onButtonClick}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center min-h-[260px] ${
                  dragActive
                    ? "border-indigo-500 bg-indigo-500/5"
                    : "border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-800 bg-slate-50/50 dark:bg-slate-900/10"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  id="image-file-input"
                  accept=".jpg,.jpeg,.png"
                  onChange={handleChange}
                  className="hidden"
                />
                <div className="p-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm mb-4">
                  <Upload className="h-6 w-6 text-gray-400 dark:text-gray-500" />
                </div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                  Drag and drop your skin image here
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
                  Supports JPG, JPEG, or PNG up to 10MB
                </p>
                <button
                  type="button"
                  id="btn-select-file"
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-900 hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-semibold transition-colors duration-150"
                >
                  Choose File
                </button>
              </div>
            ) : (
              /* Image Preview Panel */
              <div className="space-y-4">
                <div className="relative rounded-xl overflow-hidden aspect-square border border-gray-100 dark:border-gray-900 bg-black flex items-center justify-center">
                  <img
                    src={imagePreview}
                    alt="Uploaded lesion preview"
                    className="max-h-full max-w-full object-contain"
                  />
                  {isLoading && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center text-white space-y-3">
                      <div className="animate-spin rounded-full h-8 w-8 border-2 border-indigo-500 border-t-transparent" />
                      <span className="text-xs font-medium tracking-wider">AI model processing image...</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="truncate max-w-[200px] font-semibold">{imageFile?.name}</span>
                  <span>{imageFile ? `${(imageFile.size / (1024 * 1024)).toFixed(2)} MB` : ""}</span>
                </div>

                {/* Authentication prompt */}
                {!currentUser && (
                  <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl text-center space-y-3">
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      An active user account is required to securely process and save predictions.
                    </p>
                    <div className="flex justify-center space-x-2">
                      <button
                        id="btn-scanner-login"
                        onClick={() => onOpenAuth("login")}
                        className="px-3 py-1.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 text-white font-semibold rounded-lg text-xs transition-colors"
                      >
                        Login
                      </button>
                      <button
                        id="btn-scanner-register"
                        onClick={() => onOpenAuth("register")}
                        className="px-3 py-1.5 bg-gray-100 dark:bg-gray-950 hover:bg-gray-200 dark:hover:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-lg text-xs transition-colors"
                      >
                        Register
                      </button>
                    </div>
                  </div>
                )}

                {/* Simulated Disease Override for Demonstrations */}
                {currentUser && !prediction && !isLoading && (
                  <div className="p-3.5 bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-800 rounded-xl">
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                      CNN Calibration & Demo Simulation
                    </label>
                    <select
                      id="select-simulated-disease"
                      value={simulatedDisease}
                      onChange={(e) => setSimulatedDisease(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-gray-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                      <option value="">Run Real Live AI (Gemini Multimodal)</option>
                      <option value="Acne">Calibrate / Simulate Acne</option>
                      <option value="Eczema">Calibrate / Simulate Eczema</option>
                      <option value="Psoriasis">Calibrate / Simulate Psoriasis</option>
                      <option value="Ringworm">Calibrate / Simulate Ringworm</option>
                      <option value="Healthy Skin">Calibrate / Simulate Healthy Skin</option>
                    </select>
                  </div>
                )}

                <div className="flex space-x-2 pt-2">
                  <button
                    type="button"
                    id="btn-reset-scanner"
                    onClick={handleReset}
                    disabled={isLoading}
                    className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    id="btn-run-analysis"
                    onClick={handleAnalyze}
                    disabled={isLoading || !currentUser}
                    className="flex-[2] flex items-center justify-center space-x-2 px-4 py-2.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:shadow-indigo-600/10 transition-all disabled:opacity-50"
                  >
                    <Activity className="h-4 w-4 animate-pulse" />
                    <span>{isLoading ? "Analyzing..." : "Run AI Prediction"}</span>
                  </button>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="mt-4 p-3.5 bg-rose-500/5 border border-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl flex items-start space-x-2 text-xs leading-relaxed">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: AI Diagnostic Results */}
        <div className="lg:col-span-7">
          {prediction ? (
            <div className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
              {/* Heading */}
              <div className="p-6 border-b border-slate-100 dark:border-slate-900 bg-gradient-to-r from-indigo-500/5 to-blue-500/5 dark:from-indigo-500/10 dark:to-blue-500/10">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-400 text-xs font-semibold rounded-full border border-indigo-100 dark:border-indigo-900/40">
                    Neural Net Screening Complete
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {new Date(prediction.date).toLocaleDateString(undefined, {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display font-bold text-3xl text-slate-900 dark:text-white">
                    {prediction.result}
                  </h3>
                  {/* Confidence rating */}
                  <div className="text-right">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">AI Confidence</span>
                    <span className="text-2xl font-display font-extrabold text-indigo-600 dark:text-indigo-400">
                      {prediction.confidence}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Grid Contents */}
              <div className="p-6 space-y-6">
                {/* Confidence Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span>Statistical Classifier Certainty</span>
                    <span>{prediction.confidence}% / 100%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-900 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-indigo-600 to-blue-500 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${prediction.confidence}%` }}
                    />
                  </div>
                </div>

                {/* Symptoms / Visual Findings */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Associated Symptoms
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {prediction.symptoms.map((sym, i) => (
                      <li
                        key={i}
                        className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl flex items-start space-x-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                      >
                        <CheckCircle className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                        <span>{sym}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommendations */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Recommended Precautions
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {prediction.precautions.map((prec, i) => (
                      <li
                        key={i}
                        className="p-3 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl flex items-start space-x-2 text-xs text-gray-700 dark:text-gray-300 leading-relaxed"
                      >
                        <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{prec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50/50 dark:bg-gray-900/10 border border-gray-200/60 dark:border-gray-800/80 rounded-2xl p-12 text-center flex flex-col items-center justify-center min-h-[460px] text-gray-500">
              <FileImage className="h-12 w-12 text-gray-300 dark:text-gray-700 mb-4" />
              <h4 className="font-display font-semibold text-lg text-gray-900 dark:text-white mb-2">
                Awaiting Scanner Upload
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed">
                Drag or select a clear, well-lit photo of the skin lesion on the left, then click <strong>Run AI Prediction</strong> to start classification analysis.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
