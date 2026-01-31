import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { predictionInputSchema, type PredictionInput } from "@shared/schema";
import { useCreatePrediction, usePredictionHistory } from "@/hooks/use-predictions";
import { Layout } from "@/components/layout";
import { PredictionResultCard } from "@/components/prediction-result-card";
import { HistoryTable } from "@/components/history-table";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, History, BrainCircuit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const JOB_ROLES = [
  "Sales Executive",
  "Research Scientist",
  "Laboratory Technician",
  "Manufacturing Director",
  "Healthcare Representative",
  "Manager",
  "Sales Representative",
  "Research Director",
  "Human Resources"
];

export default function Dashboard() {
  const { toast } = useToast();
  const [lastPrediction, setLastPrediction] = useState<{ result: string; confidence: number } | null>(null);
  
  const form = useForm<PredictionInput>({
    resolver: zodResolver(predictionInputSchema),
    defaultValues: {
      age: 30,
      monthlyIncome: 5000,
      jobRole: "Sales Executive",
      jobSatisfaction: 3,
      yearsAtCompany: 5,
      workLifeBalance: 3,
      overTime: false,
    },
  });

  const createPrediction = useCreatePrediction();
  const { data: history, isLoading: historyLoading } = usePredictionHistory();

  function onSubmit(data: PredictionInput) {
    createPrediction.mutate(data, {
      onSuccess: (response) => {
        setLastPrediction({
          result: response.prediction,
          confidence: response.confidence
        });
        toast({
          title: "Analysis Complete",
          description: "The employee profile has been analyzed successfully.",
        });
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Prediction Failed",
          description: error.message,
        });
      }
    });
  }

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Header Section */}
        <div className="lg:col-span-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground tracking-tight">Attrition Dashboard</h1>
              <p className="text-muted-foreground mt-1 text-lg">Predict employee turnover risks using AI models.</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full border border-primary/20 shadow-sm">
              <BrainCircuit className="h-5 w-5" />
              <span className="font-medium">Model Status: Active</span>
            </div>
          </div>
        </div>

        {/* Input Form Column */}
        <div className="lg:col-span-7 space-y-8">
          <Card className="shadow-lg border-border/50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-indigo-400" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Employee Profile Analysis
              </CardTitle>
              <CardDescription>
                Enter employee metrics to generate a risk assessment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="jobRole"
                      render={({ field }) => (
                        <FormItem className="col-span-1 md:col-span-2">
                          <FormLabel>Job Role</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-background/50 h-11">
                                <SelectValue placeholder="Select a role" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {JOB_ROLES.map((role) => (
                                <SelectItem key={role} value={role}>{role}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input 
                                type="number" 
                                className="pl-3 h-11" 
                                {...field} 
                                onChange={e => field.onChange(parseInt(e.target.value))} 
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="monthlyIncome"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Monthly Income ($)</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <span className="absolute left-3 top-3 text-muted-foreground">$</span>
                              <Input 
                                type="number" 
                                className="pl-7 h-11" 
                                {...field} 
                                onChange={e => field.onChange(parseInt(e.target.value))} 
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="yearsAtCompany"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Years at Company</FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              className="h-11"
                              {...field} 
                              onChange={e => field.onChange(parseInt(e.target.value))} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="overTime"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-xl border p-3 bg-muted/20">
                          <div className="space-y-0.5">
                            <FormLabel className="text-base">Overtime?</FormLabel>
                            <FormDescription className="text-xs">
                              Does the employee work overtime?
                            </FormDescription>
                          </div>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="space-y-4 pt-2">
                    <FormField
                      control={form.control}
                      name="jobSatisfaction"
                      render={({ field }) => (
                        <FormItem>
                          <div className="flex justify-between items-center mb-2">
                            <FormLabel>Job Satisfaction (1-4)</FormLabel>
                            <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">
                              Level {field.value}
                            </span>
                          </div>
                          <FormControl>
                            <Slider
                              min={1}
                              max={4}
                              step={1}
                              defaultValue={[field.value]}
                              onValueChange={(vals) => field.onChange(vals[0])}
                              className="py-4"
                            />
                          </FormControl>
                          <div className="flex justify-between text-xs text-muted-foreground px-1">
                            <span>Low</span>
                            <span>Medium</span>
                            <span>High</span>
                            <span>Very High</span>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="workLifeBalance"
                      render={({ field }) => (
                        <FormItem>
                          <div className="flex justify-between items-center mb-2">
                            <FormLabel>Work-Life Balance (1-4)</FormLabel>
                            <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-0.5 rounded">
                              Level {field.value}
                            </span>
                          </div>
                          <FormControl>
                            <Slider
                              min={1}
                              max={4}
                              step={1}
                              defaultValue={[field.value]}
                              onValueChange={(vals) => field.onChange(vals[0])}
                              className="py-4"
                            />
                          </FormControl>
                          <div className="flex justify-between text-xs text-muted-foreground px-1">
                            <span>Bad</span>
                            <span>Good</span>
                            <span>Better</span>
                            <span>Best</span>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-12 text-lg font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
                    disabled={createPrediction.isPending}
                  >
                    {createPrediction.isPending ? (
                      <span className="flex items-center gap-2">
                        <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Analyzing...
                      </span>
                    ) : (
                      "Run Prediction Model"
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        {/* Prediction Result Column */}
        <div className="lg:col-span-5 h-full min-h-[400px]">
          <PredictionResultCard 
            prediction={lastPrediction?.result || null}
            confidence={lastPrediction?.confidence || null}
            isLoading={createPrediction.isPending}
          />
        </div>

        {/* History Table Full Width */}
        <div className="lg:col-span-12">
          <Card className="shadow-md border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <History className="h-5 w-5 text-muted-foreground" />
                Recent Predictions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <HistoryTable data={history || []} isLoading={historyLoading} />
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
