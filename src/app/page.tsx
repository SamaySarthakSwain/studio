import { Header } from "@/components/layout/header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LiveMonitoring from "@/components/dashboard/live-monitoring";
import IncidentReview from "@/components/dashboard/incident-review";
import { Activity, ListVideo } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <Tabs defaultValue="live" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
            <TabsTrigger value="live">
              <Activity className="mr-2 h-4 w-4" />
              Live Monitoring
            </TabsTrigger>
            <TabsTrigger value="review">
              <ListVideo className="mr-2 h-4 w-4" />
              Incident Review
            </TabsTrigger>
          </TabsList>
          <TabsContent value="live" className="mt-6">
            <LiveMonitoring />
          </TabsContent>
          <TabsContent value="review" className="mt-6">
            <IncidentReview />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
