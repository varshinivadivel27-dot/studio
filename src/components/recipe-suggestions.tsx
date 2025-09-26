"use client";

import { useState } from "react";
import { useInventory } from "@/context/inventory-context";
import { suggestRecipesFromInventory } from "@/ai/flows/suggest-recipes-from-inventory";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, ChefHat } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function RecipeSuggestions() {
  const { inventory } = useInventory();
  const [recipes, setRecipes] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSuggestRecipes = async () => {
    if (inventory.length === 0) {
      toast({
        title: "Pantry is empty",
        description: "Add items to your pantry to get recipe suggestions.",
        variant: "destructive"
      });
      return;
    }
    setIsLoading(true);
    setRecipes([]);
    try {
      const result = await suggestRecipesFromInventory({ inventory });
      setRecipes(result.recipes);
    } catch (error) {
      console.error("Error suggesting recipes:", error);
      toast({
        title: "Failed to get suggestions",
        description: "Could not generate recipes at this time. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-headline">Available Ingredients</CardTitle>
            <Button onClick={handleSuggestRecipes} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <ChefHat className="w-4 h-4 mr-2" />
                  Suggest Recipes
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {inventory.length > 0 ? (
            <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 text-sm">
              {inventory.map((item) => (
                <li key={item.id} className="p-2 rounded-md bg-muted/50">{item.name}</li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">Your pantry is currently empty.</p>
          )}
        </CardContent>
      </Card>
      
      {recipes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Here are some ideas!</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {recipes.map((recipe, index) => (
                <li key={index} className="flex items-center gap-2 p-3 transition-colors rounded-lg hover:bg-muted">
                  <ChefHat className="w-5 h-5 text-primary"/>
                  <span>{recipe}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {!isLoading && recipes.length === 0 && (
         <div className="flex flex-col items-center justify-center text-center py-12">
            <ChefHat className="w-16 h-16 mb-4 text-muted-foreground/50"/>
            <h3 className="text-xl font-semibold font-headline">Ready to cook?</h3>
            <p className="text-muted-foreground">Click the button above to discover recipes.</p>
         </div>
      )}
    </div>
  );
}
