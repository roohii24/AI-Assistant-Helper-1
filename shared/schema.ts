import { pgTable, text, serial, integer, boolean, timestamp, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const predictionLogs = pgTable("prediction_logs", {
  id: serial("id").primaryKey(),
  age: integer("age").notNull(),
  monthlyIncome: integer("monthly_income").notNull(),
  jobRole: text("job_role").notNull(),
  jobSatisfaction: integer("job_satisfaction").notNull(),
  yearsAtCompany: integer("years_at_company").notNull(),
  workLifeBalance: integer("work_life_balance").notNull(),
  overTime: boolean("over_time").notNull(),
  prediction: text("prediction").notNull(), // "Likely to Leave" or "Likely to Stay"
  confidence: doublePrecision("confidence").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPredictionLogSchema = createInsertSchema(predictionLogs).omit({ 
  id: true, 
  createdAt: true,
  prediction: true,
  confidence: true
});

export const predictionInputSchema = insertPredictionLogSchema;

export type InsertPredictionLog = z.infer<typeof insertPredictionLogSchema>;
export type PredictionLog = typeof predictionLogs.$inferSelect;
export type PredictionInput = z.infer<typeof predictionInputSchema>;
