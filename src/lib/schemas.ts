import { z } from "zod";

export const suggestOptionsSchema = z.object({
  platform: z.string().min(1, { message: "Platform is required." }),
  repositoryUrl: z.string().url({ message: "Please enter a valid repository URL." }).min(1, { message: "Repository URL is required." }),
  branch: z.string().min(1, { message: "Branch is required." }),
  stack: z.string().min(1, { message: "Stack is required." }),
  description: z.string().optional(),
});

export const provideGuidanceSchema = z.object({
  repositoryUrl: z.string().url({ message: "Please enter a valid repository URL." }).min(1, { message: "Repository URL is required." }),
  branch: z.string().optional(),
  deploymentTarget: z.string().optional(),
  userInstructions: z.string().optional(),
});
