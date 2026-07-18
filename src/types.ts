/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

export interface Prediction {
  id: string;
  userId: string;
  imageName: string;
  imagePath: string; // Base64 or URL
  result: string; // Acne, Eczema, Psoriasis, Ringworm, Healthy Skin
  confidence: number; // Percentage, e.g. 92.5
  date: string; // ISO string or formatted date
  symptoms: string[];
  precautions: string[];
  consultDoctor: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
}

export interface PredictResponse {
  success: boolean;
  message?: string;
  prediction?: Prediction;
}

export interface HistoryResponse {
  success: boolean;
  message?: string;
  history?: Prediction[];
}

export interface DashboardStats {
  totalPredictions: number;
  diseaseDistribution: { [key: string]: number };
  recentHistory: Prediction[];
  modelMetrics: {
    accuracy: number;
    precision: number;
    recall: number;
    epochsTrained: number;
    datasetSize: number;
  };
}
