'use server';
/**
 * @fileOverview A Genkit flow for parsing natural language transaction strings into structured data.
 *
 * - processTransactionInput - A function that handles the AI transaction parsing process.
 * - ProcessTransactionInput - The input type for the processTransactionInput function.
 * - ProcessTransactionOutput - The return type for the processTransactionInput function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const ProcessTransactionInputSchema = z
  .string()
  .describe(
    'Natural language transaction string, e.g., "Makan siang 50rb" or "Gaji bulanan 10jt"'
  );
export type ProcessTransactionInput = z.infer<
  typeof ProcessTransactionInputSchema
>;

// Output Schema
const ProcessTransactionOutputSchema = z.object({
  amount: z
    .number()
    .int()
    .positive()
    .describe(
      'The transaction amount in IDR. Convert "rb" to thousands and "jt" to millions.'
    ),
  category: z
    .string()
    .describe(
      'The category of the transaction (e.g., "Food", "Salary", "Transportation", "Shopping", "Utilities", "Entertainment", "Health", "Education").'
    ),
  type: z
    .enum(['income', 'expense'])
    .describe('The type of the transaction, either "income" or "expense".'),
  note: z
    .string()
    .describe('A descriptive note for the transaction, extracted from the input.'),
});
export type ProcessTransactionOutput = z.infer<
  typeof ProcessTransactionOutputSchema
>;

// Wrapper function
export async function processTransactionInput(
  input: ProcessTransactionInput
): Promise<ProcessTransactionOutput> {
  return processTransactionFlow(input);
}

// Prompt definition
const transactionParsingPrompt = ai.definePrompt({
  name: 'transactionParsingPrompt',
  input: {schema: ProcessTransactionInputSchema},
  output: {schema: ProcessTransactionOutputSchema},
  prompt: `You are an expert financial assistant. Your task is to parse a natural language transaction string into a structured JSON format.\nExtract the 'amount', 'category', 'type' (either 'income' or 'expense'), and a 'note'.\n\nInstructions for parsing:\n1.  **Amount**: Identify the numerical value. If "rb" is present, multiply the preceding number by 1,000. If "jt" is present, multiply the preceding number by 1,000,000. The amount must be an integer in IDR.\n2.  **Type**: Determine if the transaction is 'income' or 'expense'. Consider keywords like 'gaji', 'pemasukan', 'transfer masuk', 'dana masuk' for 'income'. Otherwise, classify as 'expense'.\n3.  **Category**: Assign a suitable category. Use common financial categories such as 'Food', 'Salary', 'Transportation', 'Shopping', 'Utilities', 'Entertainment', 'Health', 'Education', 'Bills', 'Personal', 'Other'. If unsure, use 'Other'.\n4.  **Note**: Create a concise and descriptive note for the transaction based on the input.\n\nHere is the transaction string: {{{input}}}`,
});

// Flow definition
const processTransactionFlow = ai.defineFlow(
  {
    name: 'processTransactionFlow',
    inputSchema: ProcessTransactionInputSchema,
    outputSchema: ProcessTransactionOutputSchema,
  },
  async input => {
    const {output} = await transactionParsingPrompt(input);
    if (!output) {
      throw new Error('Failed to parse transaction input.');
    }
    return output;
  }
);
