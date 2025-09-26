"use client";

import { useInventory } from "@/context/inventory-context";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { differenceInDays, parseISO } from "date-fns";
import { cn } from "@/lib/utils";
import { PackageOpen } from "lucide-react";

export function InventoryList() {
  const { inventory, removeInventoryItem, markAsWasted } = useInventory();

  if (inventory.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 border border-dashed rounded-lg">
        <PackageOpen className="w-12 h-12 text-muted-foreground" />
        <h2 className="mt-4 text-xl font-semibold font-headline">Your pantry is empty</h2>
        <p className="mt-2 text-muted-foreground">
          Click &quot;Add Item&quot; to start tracking your groceries.
        </p>
      </div>
    );
  }

  const sortedInventory = [...inventory].sort(
    (a, b) => parseISO(a.expiryDate).getTime() - parseISO(b.expiryDate).getTime()
  );

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {sortedInventory.map((item) => {
        const daysUntilExpiry = differenceInDays(parseISO(item.expiryDate), new Date());
        
        const expiryBadge = (
            <Badge
                variant={daysUntilExpiry < 0 ? "destructive" : "secondary"}
                className={cn({
                    "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300": daysUntilExpiry < 0,
                    "bg-destructive/20 text-destructive-foreground": daysUntilExpiry >= 0 && daysUntilExpiry <= 2,
                    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300": daysUntilExpiry > 2 && daysUntilExpiry <= 5,
                    "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300": daysUntilExpiry > 5,
                })}
            >
                {daysUntilExpiry < 0 ? `Expired ${-daysUntilExpiry}d ago` : `Expires in ${daysUntilExpiry}d`}
            </Badge>
        )

        return (
          <Card key={item.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="font-headline">{item.name}</CardTitle>
                {expiryBadge}
              </div>
              <CardDescription>{item.category}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p>Quantity: {item.quantity}</p>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => removeInventoryItem(item.id)}
              >
                Used
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => markAsWasted(item.id)}
              >
                Wasted
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
