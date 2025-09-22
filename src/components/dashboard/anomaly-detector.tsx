"use client";

import { useState, useEffect, useTransition } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, Bot, CircleCheck, CircleX, Loader2 } from "lucide-react";
import { detectAnomaly, AnomalyDetectionOutput } from "@/ai/flows/ai-driven-anomaly-detection";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { odishaPlaces } from "@/lib/mock-data";

function generateRandomArray(length: number, min: number, max: number): number[] {
  return Array.from({ length }, () => parseFloat((Math.random() * (max - min) + min).toFixed(2)));
}

const initialSensorData = {
  accelerometerData: [0, 0, 0],
  gyroscopeData: [0, 0, 0],
  speed: 0,
  location: odishaPlaces[0].name,
};

export default function AnomalyDetector() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [result, setResult] = useState<AnomalyDetectionOutput | null>(null);
  const [sensorData, setSensorData] = useState(initialSensorData);
  const [isClient, setIsClient] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const updateSensorData = () => {
        const randomPlace = odishaPlaces[Math.floor(Math.random() * odishaPlaces.length)];
        setSensorData({
            accelerometerData: generateRandomArray(3, -1.5, 1.5),
            gyroscopeData: generateRandomArray(3, -10, 10),
            speed: Math.floor(Math.random() * 80),
            location: randomPlace.name,
        });
        setResult(null);
        setIsLoading(false);
    }
    
    updateSensorData();

    const interval = setInterval(updateSensorData, 5000);

    return () => clearInterval(interval);
  }, [isClient]);

  const handleDetection = () => {
    startTransition(async () => {
      setResult(null);
      try {
        const detectionResult = await detectAnomaly(sensorData);
        setResult(detectionResult);
      } catch (error) {
        console.error("Anomaly detection failed:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to perform anomaly detection. Please try again.",
        });
      }
    });
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-accent" />
          AI Anomaly Detection
        </CardTitle>
        <CardDescription>
          Live sensor data is monitored to detect driving anomalies and predict potential incidents.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 flex-grow">
        <div>
          <h4 className="font-semibold mb-2">Live Sensor Data</h4>
          {isLoading ? (
             <div className="p-4 bg-muted/50 rounded-lg text-sm font-mono space-y-2 text-muted-foreground">
                <p>Speed: <span className="text-foreground font-semibold">Loading...</span></p>
                <p>Accelerometer: <span className="text-foreground font-semibold">[Loading...]</span></p>
                <p>Gyroscope: <span className="text-foreground font-semibold">[Loading...]</span></p>
                <p>Location: <span className="text-foreground font-semibold">Loading...</span></p>
             </div>
          ) : (
            <div className="p-4 bg-muted/50 rounded-lg text-sm font-mono space-y-2 text-muted-foreground">
              <p>Speed: <span className="text-foreground font-semibold">{sensorData.speed.toFixed(0)} km/h</span></p>
              <p>Accelerometer: <span className="text-foreground font-semibold">[{sensorData.accelerometerData.join(', ')}]</span></p>
              <p>Gyroscope: <span className="text-foreground font-semibold">[{sensorData.gyroscopeData.join(', ')}]</span></p>
              <p>Location: <span className="text-foreground font-semibold">{sensorData.location}</span></p>
            </div>
          )}
        </div>

        {result && (
           <Alert variant={result.isAnomalyDetected ? "destructive" : "default"} className="bg-card">
             <Bot className="h-4 w-4" />
             <AlertTitle className="flex items-center gap-2">
              {result.isAnomalyDetected ? <CircleX className="text-destructive"/> : <CircleCheck className="text-green-500"/>}
               AI Analysis Result
              </AlertTitle>
             <AlertDescription>{result.anomalyExplanation}</AlertDescription>
           </Alert>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleDetection} disabled={isPending || !isClient} className="w-full">
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Bot className="mr-2 h-4 w-4" />
          )}
          {isPending ? "Analyzing..." : "Analyze Current Data"}
        </Button>
      </CardFooter>
    </Card>
  );
}
