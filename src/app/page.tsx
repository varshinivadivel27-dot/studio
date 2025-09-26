import AppLayout from "@/components/app-layout";
import { InventoryList } from "@/components/inventory-list";

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Your Pantry
          </h1>
        </div>
        <InventoryList />
      </div>
    </AppLayout>
  );
}
