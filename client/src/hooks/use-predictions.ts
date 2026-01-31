import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type PredictionInput } from "@shared/routes";

// GET /api/predictions/history
export function usePredictionHistory() {
  return useQuery({
    queryKey: [api.predictions.getHistory.path],
    queryFn: async () => {
      const res = await fetch(api.predictions.getHistory.path);
      if (!res.ok) throw new Error("Failed to fetch prediction history");
      return api.predictions.getHistory.responses[200].parse(await res.json());
    },
  });
}

// POST /api/predict
export function useCreatePrediction() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: PredictionInput) => {
      // Validate input before sending using the shared schema if possible,
      // but here we rely on the API response validation mostly.
      const res = await fetch(api.predictions.predict.path, {
        method: api.predictions.predict.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.predictions.predict.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create prediction");
      }

      return api.predictions.predict.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      // Invalidate history so the table updates immediately
      queryClient.invalidateQueries({ queryKey: [api.predictions.getHistory.path] });
    },
  });
}
