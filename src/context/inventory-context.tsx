"use client";

import type { InventoryItem, WastedItem } from "@/types";
import { addDays, formatISO } from "date-fns";
import React, { createContext, useContext, useState } from "react";
import { v4 as uuidv4 } from "uuid";

// A workaround for "React.createContext is not a function" in RSC
const IsClientCtx = createContext(false);
export const useIsClient = () => useContext(IsClientCtx);

interface InventoryContextType {
  inventory: InventoryItem[];
  wastedItems: WastedItem[];
  addInventoryItem: (item: Omit<InventoryItem, "id" | "quantity"> & { quantity?: number }) => void;
  removeInventoryItem: (itemId: string) => void;
  markAsWasted: (itemId: string) => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(
  undefined
);

const getInitialInventory = (): InventoryItem[] => {
    const today = new Date();
    return [
      { id: '1', name: 'Organic Apples', expiryDate: formatISO(addDays(today, 5), { representation: 'date' }), category: 'Fruit', quantity: 6 },
      { id: '2', name: 'Whole Milk', expiryDate: formatISO(addDays(today, 2), { representation: 'date' }), category: 'Dairy', quantity: 1 },
      { id: '3', name: 'Sourdough Bread', expiryDate: formatISO(addDays(today, 1), { representation: 'date' }), category: 'Bakery', quantity: 1 },
      { id: '4', name: 'Cheddar Cheese', expiryDate: formatISO(addDays(today, 20), { representation: 'date' }), category: 'Dairy', quantity: 1 },
      { id: '5', name: 'Baby Spinach', expiryDate: formatISO(addDays(today, 4), { representation: 'date' }), category: 'Vegetable', quantity: 1 },
    ];
};

export const InventoryProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [inventory, setInventory] = useState<InventoryItem[]>(getInitialInventory);
  const [wastedItems, setWastedItems] = useState<WastedItem[]>([]);

  const addInventoryItem = (item: Omit<InventoryItem, "id" | "quantity"> & { quantity?: number }) => {
    const newItem: InventoryItem = {
      ...item,
      id: uuidv4(),
      quantity: item.quantity || 1
    };
    setInventory((prev) => [...prev, newItem]);
  };

  const removeInventoryItem = (itemId: string) => {
    setInventory((prev) => prev.filter((item) => item.id !== itemId));
  };

  const markAsWasted = (itemId: string) => {
    const itemToWaste = inventory.find((item) => item.id === itemId);
    if (itemToWaste) {
      const wastedItem: WastedItem = {
        ...itemToWaste,
        wastedDate: formatISO(new Date(), { representation: 'date' }),
      };
      setWastedItems((prev) => [...prev, wastedItem]);
      removeInventoryItem(itemId);
    }
  };

  return (
    <IsClientCtx.Provider value={true}>
      <InventoryContext.Provider
        value={{
          inventory,
          wastedItems,
          addInventoryItem,
          removeInventoryItem,
          markAsWasted,
        }}
      >
        {children}
      </InventoryContext.Provider>
    </IsClientCtx.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (context === undefined) {
    throw new Error("useInventory must be used within an InventoryProvider");
  }
  return context;
};
