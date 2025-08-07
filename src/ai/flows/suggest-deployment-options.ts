'use server';

/**
 * @fileOverview Suggests the best deployment options for a project based on the stack and chosen platform.
 *
 * - suggestDeploymentOptions - A function that suggests deployment options.
 * - SuggestDeploymentOptionsInput - The input type for the suggestDeploymentOptions function.
 * - SuggestDeploymentOptionsOutput - The return type for the suggestDeploymentOptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDeploymentOptionsInputSchema = z.object({
  platform: z
    .string()
    .describe('The target deployment platform (e.g., Firebase, AWS, Netlify).'),
  repositoryUrl: z.string().describe('The URL of the project repository.'),
  branch: z.string().describe('The branch to be deployed.'),
  stack: z
    .string()
    .describe(
      'The technology stack used in the project (e.g., Next.js, React, Node.js).'
    ),
  description: z
    .string()
    .optional()
    .describe('Optional description of the project for better suggestions.'),
});
export type SuggestDeploymentOptionsInput = z.infer<
  typeof SuggestDeploymentOptionsInputSchema
>;

const SuggestDeploymentOptionsOutputSchema = z.object({
  suggestedOptions: z
    .string()
    .describe(
      'A list of suggested deployment options with considerations for the given stack and platform.'
    ),
  steps: z
    .string()
    .describe('The steps to deploy to the platform using the suggested options.'),
  documentationLinks: z
    .string()
    .describe(
      'Links to official documentation or guides for the chosen deployment platform and stack.'
    ),
  configurationExport: z
    .string()
    .describe(
      'Example of deployment configurations as a file. (e.g., `.yml`, `.json`).'
    ),
});
export type SuggestDeploymentOptionsOutput = z.infer<
  typeof SuggestDeploymentOptionsOutputSchema
>;

export async function suggestDeploymentOptions(
  input: SuggestDeploymentOptionsInput
): Promise<SuggestDeploymentOptionsOutput> {
  return suggestDeploymentOptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDeploymentOptionsPrompt',
  input: {schema: SuggestDeploymentOptionsInputSchema},
  output: {schema: SuggestDeploymentOptionsOutputSchema},
  prompt: `You are an expert deployment assistant. Based on the provided information, suggest the best deployment options and improve the app.

Platform: {{{platform}}}
Repository URL: {{{repositoryUrl}}}
Branch: {{{branch}}}
Stack: {{{stack}}}
Description: {{{description}}}

Provide deployment suggestions that consider the stack, chosen platform, and project description. Include specific steps for deployment, links to relevant documentation, and a configuration export example.
`,
});

const suggestDeploymentOptionsFlow = ai.defineFlow(
  {
    name: 'suggestDeploymentOptionsFlow',
    inputSchema: SuggestDeploymentOptionsInputSchema,
    outputSchema: SuggestDeploymentOptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
