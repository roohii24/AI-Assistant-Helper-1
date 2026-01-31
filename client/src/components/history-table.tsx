import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import type { PredictionLog } from "@shared/schema";
import { 
  AlertTriangle, 
  CheckCircle2, 
  Clock 
} from "lucide-react";

interface HistoryTableProps {
  data: PredictionLog[];
  isLoading: boolean;
}

export function HistoryTable({ data, isLoading }: HistoryTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 w-full bg-muted/30 animate-pulse rounded-lg" />
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground bg-muted/10 rounded-xl border border-border/50 border-dashed">
        <Clock className="mx-auto h-12 w-12 opacity-20 mb-3" />
        <p>No prediction history available yet.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border/50 bg-card overflow-hidden shadow-sm">
      <Table>
        <TableHeader className="bg-muted/30">
          <TableRow>
            <TableHead>Result</TableHead>
            <TableHead>Confidence</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Income</TableHead>
            <TableHead>Tenure</TableHead>
            <TableHead>Predicted</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((log) => {
            const isRisk = log.prediction.toLowerCase().includes("leave");
            const percentage = Math.round(log.confidence * 100);

            return (
              <TableRow key={log.id} className="hover:bg-muted/30 transition-colors">
                <TableCell>
                  <div className="flex items-center gap-2">
                    {isRisk ? (
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                    )}
                    <span className={isRisk ? "font-medium text-destructive" : "font-medium text-green-700"}>
                      {isRisk ? "Leave" : "Stay"}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={percentage > 80 ? "default" : "secondary"}>
                    {percentage}%
                  </Badge>
                </TableCell>
                <TableCell className="font-medium text-foreground/80">{log.jobRole}</TableCell>
                <TableCell>${log.monthlyIncome.toLocaleString()}</TableCell>
                <TableCell>{log.yearsAtCompany} years</TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {log.createdAt ? formatDistanceToNow(new Date(log.createdAt), { addSuffix: true }) : 'Just now'}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
