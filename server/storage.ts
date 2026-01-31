import { db } from "./db";
import { predictionLogs, type InsertPredictionLog, type PredictionLog } from "@shared/schema";

export interface IStorage {
  createPredictionLog(log: InsertPredictionLog): Promise<PredictionLog>;
  getPredictionLogs(): Promise<PredictionLog[]>;
}

export class DatabaseStorage implements IStorage {
  async createPredictionLog(log: InsertPredictionLog): Promise<PredictionLog> {
    const [entry] = await db.insert(predictionLogs).values(log).returning();
    return entry;
  }

  async getPredictionLogs(): Promise<PredictionLog[]> {
    return await db.select().from(predictionLogs).orderBy(predictionLogs.createdAt);
  }
}

export const storage = new DatabaseStorage();
