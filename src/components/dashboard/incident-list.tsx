"use client";

import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { FileText } from "lucide-react";
import type { Incident } from "@/lib/types";
import IncidentReportGenerator from "./incident-report-generator";

interface IncidentListProps {
  incidents: Incident[];
}

export default function IncidentList({ incidents }: IncidentListProps) {
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);

  const getBadgeVariant = (type: Incident['type']) => {
    switch (type) {
      case 'Impact':
        return 'destructive';
      case 'Sudden Stop':
        return 'secondary';
      case 'Near Miss':
        return 'outline';
      default:
        return 'default';
    }
  };

  return (
    <>
      <div className="border rounded-lg bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date & Time</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Location</TableHead>
              <TableHead className="text-right">Speed</TableHead>
              <TableHead className="w-[180px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {incidents.map((incident) => (
              <TableRow key={incident.id}>
                <TableCell>{new Date(incident.timestamp).toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={getBadgeVariant(incident.type)}>{incident.type}</Badge>
                </TableCell>
                <TableCell>{incident.location}</TableCell>
                <TableCell className="text-right">{incident.speed} km/h</TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm" onClick={() => setSelectedIncident(incident)}>
                    <FileText className="mr-2 h-4 w-4" />
                    Generate Report
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!selectedIncident} onOpenChange={(isOpen) => !isOpen && setSelectedIncident(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>AI-Generated Incident Report</DialogTitle>
            <DialogDescription>An AI-powered summary and potential cause analysis of the incident.</DialogDescription>
          </DialogHeader>
          {selectedIncident && <IncidentReportGenerator incident={selectedIncident} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
