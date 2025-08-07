'use server';

import { provideDeploymentGuidance } from '@/ai/flows/provide-deployment-guidance';
import type { ProvideDeploymentGuidanceInput, ProvideDeploymentGuidanceOutput } from '@/ai/flows/provide-deployment-guidance';
import { suggestDeploymentOptions } from '@/ai/flows/suggest-deployment-options';
import type { SuggestDeploymentOptionsInput, SuggestDeploymentOptionsOutput } from '@/ai/flows/suggest-deployment-options';

export async function getDeploymentSuggestions(input: SuggestDeploymentOptionsInput): Promise<SuggestDeploymentOptionsOutput | { error: string }> {
  try {
    const result = await suggestDeploymentOptions(input);
    return result;
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Failed to get deployment suggestions: ${errorMessage}` };
  }
}

export async function getDeploymentGuidance(input: ProvideDeploymentGuidanceInput): Promise<ProvideDeploymentGuidanceOutput | { error: string }> {
  try {
    const result = await provideDeploymentGuidance(input);
    return result;
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Failed to get deployment guidance: ${errorMessage}` };
  }
}
