"use client";

import { useState, useEffect, useTransition } from "react";
import { generateIncidentReport, IncidentReportOutput } from "@/ai/flows/automated-incident-report-generation";
import type { Incident } from "@/lib/types";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

interface IncidentReportGeneratorProps {
  incident: Incident;
}

export default function IncidentReportGenerator({ incident }: IncidentReportGeneratorProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [report, setReport] = useState<IncidentReportOutput | null>(null);

  useEffect(() => {
    if (incident) {
      startTransition(async () => {
        setReport(null);
        try {
          const reportData = await generateIncidentReport({
            time: new Date(incident.timestamp).toISOString(),
            location: incident.location,
            sensorData: `Speed: ${incident.speed} km/h, Accelerometer: [${incident.accelerometerData.join(', ')}], Gyroscope: [${incident.gyroscopeData.join(', ')}]`,
            description: incident.description,
          });
          setReport(reportData);
        } catch (error) {
          console.error("Report generation failed:", error);
          toast({
            variant: "destructive",
            title: "Error",
            description: "Failed to generate incident report. Please try again.",
          });
        }
      });
    }
  }, [incident, toast]);

  if (isPending) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-muted-foreground">Generating AI report...</p>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        Could not generate report. Please try again later.
      </div>
    );
  }

  return (
    <div className="space-y-6 pt-4 pb-2">
      <div className="space-y-1">
        <h4 className="font-semibold text-lg">Incident Summary</h4>
        <p className="text-muted-foreground">{report.summary}</p>
      </div>
      <Separator />
      <div className="space-y-1">
        <h4 className="font-semibold text-lg">Potential Cause Analysis</h4>
        <p className="text-muted-foreground">{report.potentialCause}</p>
      </div>
      <Separator />
      <div>
        <h4 className="font-semibold text-lg mb-2">Original Data</h4>
        <div className="text-sm text-muted-foreground space-y-1 font-mono bg-muted/50 p-4 rounded-md">
            <p>Time: <span className="text-foreground">{new Date(incident.timestamp).toLocaleString()}</span></p>
            <p>Location: <span className="text-foreground">{incident.location}</span></p>
            <p>Type: <span className="text-foreground">{incident.type}</span></p>
        </div>
      </div>
    </div>
  );
}
