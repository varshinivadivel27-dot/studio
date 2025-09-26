export type InventoryItem = {
  id: string;
  name: string;
  expiryDate: string;
  category: string;
  quantity: number;
  photoDataUri?: string;
};

export type WastedItem = InventoryItem & {
  wastedDate: string;
};
