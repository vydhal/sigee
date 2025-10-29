'use server';
/**
 * @fileOverview A case proposal generation AI agent.
 *
 * - generateCaseProposals - A function that handles the case proposal process.
 * - GenerateCaseProposalsInput - The input type for the generateCaseProposals function.
 * - GenerateCaseProposalsOutput - The return type for the generateCaseProposals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCaseProposalsInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  stakeholderInfo: z.object({
    studentInfo: z.string().describe('Information collected from/about the student.'),
    schoolInfo: z.string().describe('Information collected from/about the school.'),
    familyInfo: z.string().describe('Information collected from/about the family.'),
  }).describe('Information collected from various stakeholders.'),
});
export type GenerateCaseProposalsInput = z.infer<typeof GenerateCaseProposalsInputSchema>;

const GenerateCaseProposalsOutputSchema = z.object({
  suggestedActions: z.string().describe('Suggested actions to take based on the collected information.'),
  relevantParties: z.string().describe('Relevant parties to involve in the case.'),
});
export type GenerateCaseProposalsOutput = z.infer<typeof GenerateCaseProposalsOutputSchema>;

export async function generateCaseProposals(input: GenerateCaseProposalsInput): Promise<GenerateCaseProposalsOutput> {
  return generateCaseProposalsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCaseProposalsPrompt',
  input: {schema: GenerateCaseProposalsInputSchema},
  output: {schema: GenerateCaseProposalsOutputSchema},
  prompt: `You are an AI assistant helping special education professionals create initial case proposals for students.\n\nBased on the information collected from various stakeholders, suggest relevant actions and parties to involve in the case of {{studentName}}.\n\nStudent Information: {{{stakeholderInfo.studentInfo}}}\nSchool Information: {{{stakeholderInfo.schoolInfo}}}\nFamily Information: {{{stakeholderInfo.familyInfo}}}\n\nSuggested Actions:\nRelevant Parties:`,
});

const generateCaseProposalsFlow = ai.defineFlow(
  {
    name: 'generateCaseProposalsFlow',
    inputSchema: GenerateCaseProposalsInputSchema,
    outputSchema: GenerateCaseProposalsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
