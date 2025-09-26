import AppLayout from "@/components/app-layout";
import RecipeSuggestions from "@/components/recipe-suggestions";

export default function RecipesPage() {
  return (
    <AppLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Recipe Suggestions
          </h1>
        </div>
        <p className="text-muted-foreground">
          Get recipe ideas based on your pantry items, especially those expiring soon.
        </p>
        <RecipeSuggestions />
      </div>
    </AppLayout>
  );
}
