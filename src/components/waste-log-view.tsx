"use client";

import { useInventory } from "@/context/inventory-context";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import type { ChartConfig } from "@/components/ui/chart";
import { format, parseISO } from "date-fns";
import { Trash2 } from "lucide-react";

export default function WasteLogView() {
  const { wastedItems } = useInventory();

  const chartData = wastedItems.reduce((acc, item) => {
    const category = item.category;
    const existing = acc.find((d) => d.category === category);
    if (existing) {
      existing.count += 1;
    } else {
      acc.push({ category, count: 1 });
    }
    return acc;
  }, [] as { category: string; count: number }[]);

  const chartConfig = {
    count: {
      label: "Items",
      color: "hsl(var(--primary))",
    },
  } satisfies ChartConfig;

  return (
    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Waste by Category</CardTitle>
          <CardDescription>
            Number of wasted items per category.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {wastedItems.length > 0 ? (
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <BarChart accessibilityLayer data={chartData} margin={{ top: 20 }}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="category"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis allowDecimals={false} />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="count" fill="var(--color-count)" radius={4} />
              </BarChart>
            </ChartContainer>
          ) : (
            <div className="flex flex-col items-center justify-center h-[250px] text-center">
               <Trash2 className="w-12 h-12 text-muted-foreground" />
               <p className="mt-2 text-muted-foreground">No wasted items yet. Great job!</p>
            </div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Wasted Items History</CardTitle>
          <CardDescription>
            A log of all items you've marked as wasted.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-auto max-h-[300px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Date Wasted</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {wastedItems.length > 0 ? (
                  wastedItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>
                        {format(parseISO(item.wastedDate), "PPP")}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="h-24 text-center">
                      No results.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
