import AppLayout from "@/components/app-layout";
import WasteReductionTips from "@/components/waste-reduction-tips";

export default function TipsPage() {
  return (
    <AppLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Waste Reduction Tips
          </h1>
        </div>
        <p className="text-muted-foreground">
          Learn simple and effective ways to minimize food waste at home.
        </p>
        <WasteReductionTips />
      </div>
    </AppLayout>
  );
}
