import AppLayout from "@/components/app-layout";
import WasteLogView from "@/components/waste-log-view";

export default function WasteLogPage() {
  return (
    <AppLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Waste Log
          </h1>
        </div>
        <p className="text-muted-foreground">
          Track your food waste to understand your habits and reduce your impact.
        </p>
        <WasteLogView />
      </div>
    </AppLayout>
  );
}
