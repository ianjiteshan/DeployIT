'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { provideGuidanceSchema } from '@/lib/schemas';
import { Loader2 } from 'lucide-react';

type ProvideGuidanceFormProps = {
  onSubmit: (data: z.infer<typeof provideGuidanceSchema>) => Promise<void>;
  isSubmitting: boolean;
};

export function ProvideGuidanceForm({ onSubmit, isSubmitting }: ProvideGuidanceFormProps) {
  const form = useForm<z.infer<typeof provideGuidanceSchema>>({
    resolver: zodResolver(provideGuidanceSchema),
    defaultValues: {
      repositoryUrl: '',
      branch: 'main',
      deploymentTarget: '',
      userInstructions: '',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="repositoryUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Repository URL</FormLabel>
              <FormControl>
                <Input placeholder="https://github.com/user/repo" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="branch"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Branch (Optional)</FormLabel>
              <FormControl>
                <Input placeholder="main" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="deploymentTarget"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Deployment Target (Optional)</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Firebase, AWS, Netlify" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="userInstructions"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Specific Instructions (Optional)</FormLabel>
              <FormControl>
                <Textarea placeholder="Any specific goals or instructions for the AI..." {...field} className="min-h-[148px]" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isSubmitting} className="w-full !mt-6">
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Get Guidance
        </Button>
      </form>
    </Form>
  );
}
