"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useInventory } from "@/context/inventory-context";
import { scanGroceryItem } from "@/ai/flows/scan-grocery-item";
import { Loader2, Upload } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";

type DialogProps = React.ComponentProps<typeof Dialog>;

export function AddItemDialog({ ...props }: DialogProps) {
  const { addInventoryItem } = useInventory();
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [barcode, setBarcode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve(reader.result as string);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!photoFile) {
      toast({
        title: "Photo required",
        description: "Please upload a photo of the grocery item.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const photoDataUri = await fileToDataUri(photoFile);
      const result = await scanGroceryItem({
        photoDataUri,
        barcode: barcode || undefined,
      });

      addInventoryItem({
        name: result.itemName,
        expiryDate: result.expiryDate,
        category: result.category,
        photoDataUri,
      });

      toast({
        title: "Item Added",
        description: `${result.itemName} has been added to your pantry.`,
      });

      // Reset form and close dialog
      setPhotoFile(null);
      setPhotoPreview(null);
      setBarcode("");
      props.onOpenChange?.(false);
    } catch (error) {
      console.error("Error scanning item:", error);
      toast({
        title: "Scan Failed",
        description: "Could not identify the item. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog {...props}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="font-headline">Add New Item</DialogTitle>
            <DialogDescription>
              Upload a photo to automatically scan your grocery item. Add a
              barcode for better accuracy.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="photo">Photo</Label>
              <div className="flex items-center justify-center w-full">
                <label
                  htmlFor="photo"
                  className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer border-border bg-card hover:bg-muted"
                >
                  {photoPreview ? (
                    <Image
                      src={photoPreview}
                      alt="Preview"
                      width={192}
                      height={192}
                      className="object-contain w-full h-full p-2 rounded-lg"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                      <p className="mb-2 text-sm text-muted-foreground">
                        <span className="font-semibold">Click to upload</span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PNG, JPG, or WEBP
                      </p>
                    </div>
                  )}
                  <Input
                    id="photo"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoChange}
                    required
                  />
                </label>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="barcode">Barcode (Optional)</Label>
              <Input
                id="barcode"
                value={barcode}
                onChange={(e) => setBarcode(e.target.value)}
                placeholder="Enter barcode number"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Scanning...
                </>
              ) : (
                "Add Item"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
