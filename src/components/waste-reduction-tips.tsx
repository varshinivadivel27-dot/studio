import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

const tips = [
  {
    title: "First In, First Out",
    description: "Organize your fridge and pantry so you see and use older items first. Place new groceries at the back.",
    imageId: "tip-1",
  },
  {
    title: "Store Herbs Properly",
    description: "Keep herbs like cilantro and parsley fresh longer by trimming the stems and placing them in a jar with water, like a bouquet of flowers.",
    imageId: "tip-2",
  },
  {
    title: "Label Your Leftovers",
    description: "Use clear containers for leftovers and label them with the contents and date. This way, you won't forget what's inside.",
    imageId: "tip-3",
  },
  {
    title: "Shop with a List",
    description: "Plan your meals for the week and make a detailed shopping list. Stick to it to avoid impulse buys you might not use.",
    imageId: "tip-4",
  },
];

export default function WasteReductionTips() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {tips.map((tip) => {
        const imageData = PlaceHolderImages.find((img) => img.id === tip.imageId);
        return (
          <Card key={tip.title}>
            {imageData && (
              <div className="overflow-hidden rounded-t-lg aspect-video">
                <Image
                  src={imageData.imageUrl}
                  alt={imageData.description}
                  width={600}
                  height={400}
                  data-ai-hint={imageData.imageHint}
                  className="object-cover w-full h-full transition-transform hover:scale-105"
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="font-headline">{tip.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{tip.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
