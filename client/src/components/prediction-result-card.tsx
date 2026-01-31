import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PredictionResultCardProps {
  prediction: string | null;
  confidence: number | null;
  isLoading: boolean;
}

export function PredictionResultCard({ prediction, confidence, isLoading }: PredictionResultCardProps) {
  if (isLoading) {
    return (
      <div className="h-full bg-card rounded-2xl border border-border/50 p-8 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
        <div className="relative h-20 w-20">
          <div className="absolute inset-0 rounded-full border-4 border-muted"></div>
          <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
          <ActivityIcon className="absolute inset-0 m-auto h-8 w-8 text-primary animate-pulse" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground">Analyzing Employee Profile</h3>
          <p className="text-muted-foreground mt-2">Running ML model prediction...</p>
        </div>
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="h-full bg-card/50 rounded-2xl border border-border/50 border-dashed p-8 flex flex-col items-center justify-center text-center space-y-4">
        <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
          <ArrowRight className="h-8 w-8 text-muted-foreground/50" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground/80">Ready to Predict</h3>
          <p className="text-muted-foreground mt-1 max-w-xs mx-auto">
            Fill out the employee form on the left to generate an attrition risk assessment.
          </p>
        </div>
      </div>
    );
  }

  const isHighRisk = prediction.toLowerCase().includes("leave");
  const percentage = Math.round((confidence || 0) * 100);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={cn(
          "h-full rounded-2xl border-2 p-8 shadow-xl flex flex-col items-center justify-center text-center space-y-6 overflow-hidden relative",
          isHighRisk 
            ? "bg-red-50/50 border-red-200 shadow-red-500/10" 
            : "bg-green-50/50 border-green-200 shadow-green-500/10"
        )}
      >
        {/* Background decorative elements */}
        <div className={cn(
          "absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-20 blur-3xl",
          isHighRisk ? "bg-red-500" : "bg-green-500"
        )} />
        <div className={cn(
          "absolute -bottom-24 -left-24 w-64 h-64 rounded-full opacity-20 blur-3xl",
          isHighRisk ? "bg-orange-500" : "bg-emerald-500"
        )} />

        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className={cn(
            "h-24 w-24 rounded-full flex items-center justify-center shadow-lg mb-2 relative z-10",
            isHighRisk 
              ? "bg-gradient-to-br from-red-500 to-orange-600 text-white" 
              : "bg-gradient-to-br from-green-500 to-emerald-600 text-white"
          )}
        >
          {isHighRisk ? (
            <AlertTriangle className="h-12 w-12" />
          ) : (
            <CheckCircle2 className="h-12 w-12" />
          )}
        </motion.div>

        <div className="relative z-10 space-y-2">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className={cn(
              "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
              isHighRisk ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
            )}>
              Prediction Result
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl font-display font-bold text-foreground"
          >
            {prediction}
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-muted-foreground max-w-xs mx-auto"
          >
            The model is <span className="font-bold text-foreground">{percentage}% confident</span> in this assessment based on the provided metrics.
          </motion.p>
        </div>

        {/* Confidence Meter */}
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "100%" }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="w-full max-w-xs bg-black/5 rounded-full h-3 mt-4 relative overflow-hidden"
        >
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ delay: 0.8, duration: 1, type: "spring" }}
            className={cn(
              "absolute left-0 top-0 bottom-0 rounded-full",
              isHighRisk ? "bg-red-500" : "bg-green-500"
            )}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ActivityIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
