import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { execFile } from "child_process";
import path from "path";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.predictions.predict.path, async (req, res) => {
    try {
      const input = api.predictions.predict.input.parse(req.body);

      // Prepare arguments for Python script
      const args = [
        String(input.age),
        String(input.monthlyIncome),
        input.jobRole,
        String(input.jobSatisfaction),
        String(input.yearsAtCompany),
        String(input.workLifeBalance),
        input.overTime ? 'Yes' : 'No'
      ];

      // Execute Python script
      execFile('python3', [path.join(process.cwd(), 'ml/predict.py'), ...args], async (error, stdout, stderr) => {
        if (error) {
          console.error('Python Error:', stderr);
          return res.status(500).json({ message: 'Prediction failed: ' + stderr });
        }

        try {
          // Parse Python output (expected JSON)
          const result = JSON.parse(stdout.trim());
          
          // Save to database
          const log = await storage.createPredictionLog({
            ...input,
            prediction: result.prediction,
            confidence: result.confidence
          });

          res.json({
            ...result,
            logId: log.id
          });
        } catch (e) {
          console.error('Output Parse Error:', stdout);
          res.status(500).json({ message: 'Failed to parse prediction result' });
        }
      });

    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: 'Internal Server Error' });
    }
  });

  app.get(api.predictions.getHistory.path, async (req, res) => {
    const logs = await storage.getPredictionLogs();
    res.json(logs);
  });

  return httpServer;
}
