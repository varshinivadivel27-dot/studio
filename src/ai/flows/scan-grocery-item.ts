'use server';

/**
 * @fileOverview Grocery item scanning flow using barcode and image recognition.
 *
 * - scanGroceryItem - A function that handles the grocery item scanning process.
 * - ScanGroceryItemInput - The input type for the scanGroceryItem function.
 * - ScanGroceryItemOutput - The return type for the scanGroceryItem function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScanGroceryItemInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the grocery item, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  barcode: z.string().optional().describe('The barcode of the grocery item, if available.'),
});
export type ScanGroceryItemInput = z.infer<typeof ScanGroceryItemInputSchema>;

const ScanGroceryItemOutputSchema = z.object({
  itemName: z.string().describe('The name of the grocery item.'),
  expiryDate: z.string().describe('The expiry date of the grocery item in ISO 8601 format (YYYY-MM-DD).'),
  category: z.string().describe('The category of the grocery item (e.g., fruit, vegetable, dairy).'),
});
export type ScanGroceryItemOutput = z.infer<typeof ScanGroceryItemOutputSchema>;

export async function scanGroceryItem(input: ScanGroceryItemInput): Promise<ScanGroceryItemOutput> {
  return scanGroceryItemFlow(input);
}

const scanGroceryItemPrompt = ai.definePrompt({
  name: 'scanGroceryItemPrompt',
  input: {schema: ScanGroceryItemInputSchema},
  output: {schema: ScanGroceryItemOutputSchema},
  prompt: `You are an AI assistant designed to identify grocery items and their expiry dates.

  Analyze the following information to extract the item name, expiry date, and category.

  {% if barcode %}Barcode: {{barcode}}{% endif %}
  Photo: {{media url=photoDataUri}}

  If the expiry date is not visible in the image, make a best guess based on the type of food it is.  Return the expiry date in ISO 8601 format (YYYY-MM-DD).
`,
});

const scanGroceryItemFlow = ai.defineFlow(
  {
    name: 'scanGroceryItemFlow',
    inputSchema: ScanGroceryItemInputSchema,
    outputSchema: ScanGroceryItemOutputSchema,
  },
  async input => {
    const {output} = await scanGroceryItemPrompt(input);
    return output!;
  }
);
