import { z } from 'zod';
import { predictionInputSchema, predictionLogs } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  predictions: {
    predict: {
      method: 'POST' as const,
      path: '/api/predict',
      input: predictionInputSchema,
      responses: {
        200: z.object({
          prediction: z.string(),
          confidence: z.number(),
          logId: z.number().optional()
        }),
        400: errorSchemas.validation,
        500: errorSchemas.internal
      },
    },
    getHistory: {
      method: 'GET' as const,
      path: '/api/predictions/history',
      responses: {
        200: z.array(z.custom<typeof predictionLogs.$inferSelect>()),
      }
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
