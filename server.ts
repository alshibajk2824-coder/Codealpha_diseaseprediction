/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import 'dotenv/config';
import express from "express";
import path from "path";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";
import { DbService } from "./server/db.js";
import { analyzeSkinImage, DiseaseData } from "./server/ai.js";

// Password helper using standard crypto
function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase payload limit to handle base64 image uploads
  app.use(express.json({ limit: "15mb" }));
  app.use(express.urlencoded({ extended: true, limit: "15mb" }));

  // Static assets folder for public uploads if any
  const uploadsDir = path.join(process.cwd(), "uploads");
  if (!path.resolve(uploadsDir)) {
    // Parent directories are made automatically
  }

  // --- API Authentication Middleware ---
  // We use a simple custom token or user-id header for full API capability
  const getAuthUserId = (req: express.Request): string | null => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      return authHeader.split(" ")[1]; // Simple token is just user ID for this template DB
    }
    return null;
  };

  // --- AUTH ENDPOINTS ---
  
  // Register
  app.post("/api/auth/register", (req, res) => {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: "All fields are required" });
      }

      const existingUser = DbService.findUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ success: false, message: "Email already registered" });
      }

      const passwordHash = hashPassword(password);
      const user = DbService.createUser(name, email, passwordHash);

      return res.json({
        success: true,
        message: "Registration successful",
        user,
      });
    } catch (err: any) {
      console.error("Register error:", err);
      return res.status(500).json({ success: false, message: "Server error during registration" });
    }
  });

  // Login
  app.post("/api/auth/login", (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ success: false, message: "Email and password are required" });
      }

      const user = DbService.findUserByEmail(email);
      if (!user) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid email or password. (Note: Since this is a temporary preview container, the database is reset when the server restarts. Please click Register to sign up again! / குறிப்பு: தற்காலிக சர்வர் என்பதால் கணக்கு நீக்கப்பட்டிருக்கலாம். லாகின் ஆகவில்லை எனில் கீழே உள்ள Register-ஐ கிளிக் செய்து மீண்டும் புதிய கணக்கை உருவாக்கவும்.)" 
        });
      }

      const inputHash = hashPassword(password);
      if (user.passwordHash !== inputHash) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid email or password. (Note: Since this is a temporary preview container, the database is reset when the server restarts. Please click Register to sign up again! / குறிப்பு: தற்காலிக சர்வர் என்பதால் கணக்கு நீக்கப்பட்டிருக்கலாம். லாகின் ஆகவில்லை எனில் கீழே உள்ள Register-ஐ கிளிக் செய்து மீண்டும் புதிய கணக்கை உருவாக்கவும்.)" 
        });
      }

      const { passwordHash: _, ...safeUser } = user;
      return res.json({
        success: true,
        message: "Login successful",
        user: safeUser,
      });
    } catch (err: any) {
      console.error("Login error:", err);
      return res.status(500).json({ success: false, message: "Server error during login" });
    }
  });

  // Get Diseases Reference Info
  app.get("/api/disease-info", (req, res) => {
    res.json({ success: true, data: DiseaseData });
  });

  // --- PROTECTED API ENDPOINTS (Require Authorization) ---

  // Analyze skin image and store prediction
  app.post("/api/predict", async (req, res) => {
    try {
      const userId = getAuthUserId(req);
      if (!userId) {
        return res.status(401).json({ success: false, message: "Unauthorized. Please log in first." });
      }

      const { image, imageName, simulatedDisease } = req.body;
      if (!image) {
        return res.status(400).json({ success: false, message: "Image is required" });
      }

      // Perform Gemini or fallback CNN prediction
      const result = await analyzeSkinImage(image, simulatedDisease);

      // Save prediction result to DB
      const storedPrediction = DbService.addPrediction({
        userId,
        imageName: imageName || "skin_upload.jpg",
        imagePath: image, // Store the base64 or a local mock reference
        result: result.disease,
        confidence: result.confidence,
        symptoms: result.symptoms,
        precautions: result.precautions,
        consultDoctor: result.consultDoctor,
      });

      return res.json({
        success: true,
        prediction: storedPrediction,
      });
    } catch (err: any) {
      console.error("Prediction API error:", err);
      return res.status(500).json({ success: false, message: "Error during skin disease analysis" });
    }
  });

  // Get User Prediction History
  app.get("/api/history", (req, res) => {
    try {
      const userId = getAuthUserId(req);
      if (!userId) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
      }

      const history = DbService.getUserPredictions(userId);
      return res.json({ success: true, history });
    } catch (err: any) {
      console.error("Get history error:", err);
      return res.status(500).json({ success: false, message: "Error retrieving prediction history" });
    }
  });

  // Delete Prediction from History
  app.delete("/api/history/:id", (req, res) => {
    try {
      const userId = getAuthUserId(req);
      const { id } = req.params;
      if (!userId) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
      }

      const deleted = DbService.deletePrediction(userId, id);
      if (deleted) {
        return res.json({ success: true, message: "Prediction deleted successfully" });
      } else {
        return res.status(404).json({ success: false, message: "Prediction not found" });
      }
    } catch (err: any) {
      console.error("Delete prediction error:", err);
      return res.status(500).json({ success: false, message: "Error deleting prediction" });
    }
  });

  // Get Dashboard Stats
  app.get("/api/stats", (req, res) => {
    try {
      const userId = getAuthUserId(req);
      if (!userId) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
      }

      const stats = DbService.getUserStats(userId);
      return res.json({ success: true, stats });
    } catch (err: any) {
      console.error("Get stats error:", err);
      return res.status(500).json({ success: false, message: "Error retrieving stats" });
    }
  });


  // --- VITE DEV / PRODUCTION STATIC SERVING ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Skin Disease Detection Server running on http://localhost:${PORT}`);
  });
}

startServer();
