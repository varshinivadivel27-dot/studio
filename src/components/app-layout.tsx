"use client";

import { usePathname } from "next/navigation";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  LayoutGrid,
  Soup,
  Trash2,
  Lightbulb,
  PlusCircle,
} from "lucide-react";
import { Icons } from "@/components/icons";
import { AddItemDialog } from "./add-item-dialog";
import { useState } from "react";
import { Button } from "./ui/button";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutGrid },
  { href: "/recipes", label: "Recipes", icon: Soup },
  { href: "/waste-log", label: "Waste Log", icon: Trash2 },
  { href: "/tips", label: "Tips", icon: Lightbulb },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Icons.logo className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-semibold font-headline text-foreground">
              Waste Not
            </h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <a href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex items-center justify-between h-14 px-4 border-b bg-background/80 backdrop-blur-sm md:justify-end">
          <SidebarTrigger className="md:hidden" />
          <AddItemDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
             <Button onClick={() => setIsDialogOpen(true)}>
                <PlusCircle className="mr-2" />
                Add Item
             </Button>
          </AddItemDialog>
        </header>
        <main>{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
