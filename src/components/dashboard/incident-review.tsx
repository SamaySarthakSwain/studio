import IncidentList from "./incident-list";
import { mockIncidents } from "@/lib/mock-data";

export default function IncidentReview() {
  return (
    <div className="bg-card p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-2">Recorded Incidents</h2>
      <p className="text-muted-foreground mb-6">
        Review automatically recorded driving incidents. Select an incident to generate a detailed AI-powered report.
      </p>
      <IncidentList incidents={mockIncidents} />
    </div>
  );
}
