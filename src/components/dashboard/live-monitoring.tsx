import AnomalyDetector from "./anomaly-detector";
import V2VAlerts from "./v2v-alerts";

export default function LiveMonitoring() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <AnomalyDetector />
      <V2VAlerts />
    </div>
  );
}
