'use server';
/**
 * @fileOverview AI-powered deployment guidance flow.
 *
 * - provideDeploymentGuidance - A function that provides deployment guidance for a given repository.
 * - ProvideDeploymentGuidanceInput - The input type for the provideDeploymentGuidance function.
 * - ProvideDeploymentGuidanceOutput - The return type for the provideDeploymentGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideDeploymentGuidanceInputSchema = z.object({
  repositoryUrl: z.string().describe('The URL of the repository containing the application code.'),
  branch: z.string().optional().describe('The branch of the repository to analyze (optional). Defaults to main.'),
  deploymentTarget: z.string().optional().describe('The desired deployment platform (e.g., Firebase, AWS, Netlify).'),
  userInstructions: z.string().optional().describe('Any specific instructions or goals from the user.'),
});
export type ProvideDeploymentGuidanceInput = z.infer<typeof ProvideDeploymentGuidanceInputSchema>;

const ProvideDeploymentGuidanceOutputSchema = z.object({
  deploymentGuidance: z.string().describe('Step-by-step instructions and suggestions for deploying the application.'),
  improvementSuggestions: z.string().optional().describe('Suggestions for improving the application or deployment process.'),
  documentationLinks: z.string().optional().describe('Useful links to documentation for the chosen platform and stack.'),
  suggestedConfiguration: z.string().optional().describe('Suggested configuration for deployment. '),
});
export type ProvideDeploymentGuidanceOutput = z.infer<typeof ProvideDeploymentGuidanceOutputSchema>;

export async function provideDeploymentGuidance(input: ProvideDeploymentGuidanceInput): Promise<ProvideDeploymentGuidanceOutput> {
  return provideDeploymentGuidanceFlow(input);
}

const provideDeploymentGuidancePrompt = ai.definePrompt({
  name: 'provideDeploymentGuidancePrompt',
  input: {schema: ProvideDeploymentGuidanceInputSchema},
  output: {schema: ProvideDeploymentGuidanceOutputSchema},
  prompt: `You are an expert deployment engineer. Analyze the provided repository and generate step-by-step guidance on how to deploy it.

  Consider the following information:
  - Repository URL: {{{repositoryUrl}}}
  - Branch: {{{branch}}}
  - Deployment Target: {{{deploymentTarget}}}
  - User Instructions: {{{userInstructions}}}

  Provide detailed deployment guidance, including:
  - Step-by-step instructions for deploying the application to the specified target.
  - Suggestions for improving the application or deployment process.
  - Links to relevant documentation for the chosen platform and stack.
  - Suggested Configuration for deployment.
  `,
});

const provideDeploymentGuidanceFlow = ai.defineFlow(
  {
    name: 'provideDeploymentGuidanceFlow',
    inputSchema: ProvideDeploymentGuidanceInputSchema,
    outputSchema: ProvideDeploymentGuidanceOutputSchema,
  },
  async input => {
    const {output} = await provideDeploymentGuidancePrompt(input);
    return output!;
  }
);
