"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Siren, AlertTriangle } from "lucide-react";
import type { V2VAlert } from "@/lib/types";
import { mockV2VAlerts } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export default function V2VAlerts() {
  const [alerts, setAlerts] = useState<V2VAlert[]>([]);

  useEffect(() => {
    // Initial alerts
    setAlerts(mockV2VAlerts.slice(0, 1));

    // Simulate new alerts coming in
    const interval = setInterval(() => {
      setAlerts(prevAlerts => {
        const newAlertIndex = Math.floor(Math.random() * mockV2VAlerts.length);
        const newAlert = mockV2VAlerts[newAlertIndex];
        const uniqueNewAlert = { ...newAlert, id: `${newAlert.id}-${Date.now()}`};
        const updatedAlerts = [uniqueNewAlert, ...prevAlerts];
        return updatedAlerts.slice(0, 5); // Keep last 5 alerts
      });
    }, 7000); // New alert every 7 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Siren className="h-6 w-6 text-accent" />
          V2V Alert System
        </CardTitle>
      </CardHeader>
      <CardContent>
        {alerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-48">
            <Siren className="w-10 h-10 mb-4" />
            <p>No active alerts. Drive safely.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-start gap-4 p-4 bg-card-foreground/[.03] rounded-lg border border-border/50 animate-in fade-in-0 slide-in-from-top-4 duration-500">
                <div className="p-2 bg-destructive/10 rounded-full mt-1">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold">{alert.type}</h4>
                    <Badge variant="destructive">{alert.distance}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{alert.details}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
