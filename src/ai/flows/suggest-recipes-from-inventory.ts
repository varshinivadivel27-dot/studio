'use server';
/**
 * @fileOverview Recipe suggestion flow based on user's inventory.
 *
 * - suggestRecipesFromInventory - A function that suggests recipes based on the user's current grocery inventory,
 *   prioritizing items nearing their expiry dates.
 * - SuggestRecipesInput - The input type for the suggestRecipesFromInventory function, which includes the user's inventory.
 * - SuggestRecipesOutput - The return type for the suggestRecipesFromInventory function, which provides a list of suggested recipes.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the schema for a single grocery item
const GroceryItemSchema = z.object({
  name: z.string().describe('The name of the grocery item.'),
  expiryDate: z.string().describe('The expiry date of the grocery item (YYYY-MM-DD).'),
  quantity: z.number().describe('The quantity of the grocery item.'),
});

// Define the input schema for the suggestRecipes function
const SuggestRecipesInputSchema = z.object({
  inventory: z
    .array(GroceryItemSchema)
    .describe('An array of grocery items currently in the user\'s inventory.'),
});
export type SuggestRecipesInput = z.infer<typeof SuggestRecipesInputSchema>;

// Define the output schema for the suggestRecipes function
const SuggestRecipesOutputSchema = z.object({
  recipes: z
    .array(z.string())
    .describe('An array of suggested recipes based on the user\'s inventory.'),
});
export type SuggestRecipesOutput = z.infer<typeof SuggestRecipesOutputSchema>;

export async function suggestRecipesFromInventory(input: SuggestRecipesInput): Promise<SuggestRecipesOutput> {
  return suggestRecipesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRecipesPrompt',
  input: {schema: SuggestRecipesInputSchema},
  output: {schema: SuggestRecipesOutputSchema},
  prompt: `You are a recipe suggestion expert. Given the user's current grocery inventory, suggest recipes that utilize the ingredients, prioritizing those nearing their expiry dates.

Here is the user's inventory:
{{#each inventory}}
- {{name}} (Expiry: {{expiryDate}}, Quantity: {{quantity}})
{{/each}}

Suggest recipes that minimize food waste by using items that are expiring soon. Only provide a list of recipe names, do not provide instructions or additional information. Do not suggest recipes that contain ingredients not listed in the inventory.

Recipes:`,
});

const suggestRecipesFlow = ai.defineFlow(
  {
    name: 'suggestRecipesFlow',
    inputSchema: SuggestRecipesInputSchema,
    outputSchema: SuggestRecipesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
