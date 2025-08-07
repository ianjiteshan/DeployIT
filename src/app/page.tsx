'use client';

import { useState, useEffect } from 'react';
import { Rocket, Bot, Moon, Sun, Sparkles, Heart, Linkedin, Instagram, Mail } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SuggestOptionsForm } from '@/components/deployment-helper/suggest-options-form';
import { ProvideGuidanceForm } from '@/components/deployment-helper/provide-guidance-form';
import { DeploymentOptionsDisplay } from '@/components/deployment-helper/deployment-options-display';
import { DeploymentGuidanceDisplay } from '@/components/deployment-helper/deployment-guidance-display';
import { getDeploymentSuggestions, getDeploymentGuidance } from './actions';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { suggestOptionsSchema, provideGuidanceSchema } from '@/lib/schemas';
import { AnimatePresence, motion } from 'framer-motion';

import type { ProvideDeploymentGuidanceOutput } from '@/ai/flows/provide-deployment-guidance';
import type { SuggestDeploymentOptionsOutput } from '@/ai/flows/suggest-deployment-options';

function WelcomeBanner({ onDismiss }: { onDismiss: () => void }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background p-8"
        >
            <div className="text-center space-y-6">
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
                >
                    <Rocket className="h-24 w-24 mx-auto text-primary" />
                </motion.div>
                <motion.h1 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1, transition: { delay: 0.4, duration: 0.5 } }}
                    className="text-5xl font-bold font-headline"
                >
                    Ready to Deploy?
                </motion.h1>
                <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1, transition: { delay: 0.6, duration: 0.5 } }}
                    className="text-lg text-muted-foreground max-w-2xl mx-auto"
                >
                    Get expert, AI-powered suggestions and step-by-step guidance for deploying your applications seamlessly.
                </motion.p>
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1, transition: { delay: 0.8, duration: 0.5 } }}
                >
                    <Button onClick={onDismiss} size="lg" className="text-lg">
                        <Sparkles className="mr-2 h-5 w-5" />
                        Get Started
                    </Button>
                </motion.div>
            </div>
        </motion.div>
    );
}

function AppContent() {
    const { toast } = useToast();
    const [suggestOptionsResult, setSuggestOptionsResult] = useState<SuggestDeploymentOptionsOutput | null>(null);
    const [isSuggesting, setIsSuggesting] = useState(false);
    const [provideGuidanceResult, setProvideGuidanceResult] = useState<ProvideDeploymentGuidanceOutput | null>(null);
    const [isGuiding, setIsGuiding] = useState(false);
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme') || 'light';
        setTheme(storedTheme);
        document.documentElement.classList.toggle('dark', storedTheme === 'dark');
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
    };

    const handleSuggestOptions = async (data: z.infer<typeof suggestOptionsSchema>) => {
        setIsSuggesting(true);
        setSuggestOptionsResult(null);
        const result = await getDeploymentSuggestions(data);
        if ('error' in result) {
            toast({ variant: 'destructive', title: 'Error', description: result.error });
        } else {
            setSuggestOptionsResult(result);
        }
        setIsSuggesting(false);
    };

    const handleProvideGuidance = async (data: z.infer<typeof provideGuidanceSchema>) => {
        setIsGuiding(true);
        setProvideGuidanceResult(null);
        const result = await getDeploymentGuidance(data);
        if ('error' in result) {
            toast({ variant: 'destructive', title: 'Error', description: result.error });
        } else {
            setProvideGuidanceResult(result);
        }
        setIsGuiding(false);
    };

    const ResultPanel = ({isLoading, hasResult, resultComponent, emptyMessage, title, description}: {isLoading: boolean, hasResult: boolean, resultComponent: React.ReactNode, emptyMessage: string, title: string, description: string}) => (
        <Card className="flex flex-col min-h-[640px] bg-card/50 dark:bg-card/20 border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <Sparkles className="h-6 w-6 text-primary" />
                    <div>
                        <CardTitle>{title}</CardTitle>
                        <CardDescription>{description}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center p-6">
              <AnimatePresence mode="wait">
                {isLoading && (
                  <motion.div key="loader" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
                    <Bot className="h-16 w-16 animate-pulse text-primary" />
                  </motion.div>
                )}
                {!isLoading && !hasResult && (
                  <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center text-muted-foreground">
                    <p>{emptyMessage}</p>
                  </motion.div>
                )}
                {!isLoading && hasResult && (
                  <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="w-full h-full overflow-y-auto">
                    {resultComponent}
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
        </Card>
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-accent dark:from-background dark:to-accent/30">
            <main className="container mx-auto p-4 sm:p-6 lg:p-8">
                <header className="flex justify-between items-center mb-12">
                    <div className="flex items-center gap-4">
                        <Rocket className="h-10 w-10 text-primary" />
                        <div>
                            <h1 className="text-4xl font-bold font-headline">Deployment Helper</h1>
                            <p className="mt-1 text-lg text-muted-foreground">
                                AI-powered deployment assistance.
                            </p>
                        </div>
                    </div>
                     <Button onClick={toggleTheme} variant="ghost" size="icon">
                        <Sun className="h-6 w-6 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute h-6 w-6 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                        <span className="sr-only">Toggle theme</span>
                    </Button>
                </header>

                <Tabs defaultValue="suggest" className="w-full">
                    <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 bg-muted/80">
                        <TabsTrigger value="suggest">Suggest Options</TabsTrigger>
                        <TabsTrigger value="guidance">Provide Guidance</TabsTrigger>
                    </TabsList>
                    <TabsContent value="suggest" className="mt-6">
                       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                        <div className="grid gap-8 md:grid-cols-2">
                            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <CardHeader>
                                    <CardTitle>Deployment Information</CardTitle>
                                    <CardDescription>Provide details about your project to get deployment suggestions.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <SuggestOptionsForm onSubmit={handleSuggestOptions} isSubmitting={isSuggesting} />
                                </CardContent>
                            </Card>
                            <ResultPanel 
                                isLoading={isSuggesting} 
                                hasResult={!!suggestOptionsResult} 
                                resultComponent={suggestOptionsResult && <DeploymentOptionsDisplay data={suggestOptionsResult} />}
                                emptyMessage="Your deployment suggestions will appear here."
                                title="AI Recommendations"
                                description="Our AI will analyze your input and provide the best options."
                            />
                        </div>
                        </motion.div>
                    </TabsContent>
                    <TabsContent value="guidance" className="mt-6">
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                         <div className="grid gap-8 md:grid-cols-2">
                            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <CardHeader>
                                    <CardTitle>Repository Information</CardTitle>
                                    <CardDescription>Provide details about your repository for deployment guidance.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ProvideGuidanceForm onSubmit={handleProvideGuidance} isSubmitting={isGuiding} />
                                </CardContent>
                            </Card>
                            <ResultPanel 
                                isLoading={isGuiding} 
                                hasResult={!!provideGuidanceResult} 
                                resultComponent={provideGuidanceResult && <DeploymentGuidanceDisplay data={provideGuidanceResult} />}
                                emptyMessage="Your deployment guidance will appear here."
                                title="AI-Generated Guidance"
                                description="Step-by-step instructions for deploying your app."
                            />
                        </div>
                        </motion.div>
                    </TabsContent>
                </Tabs>
            </main>
            <footer className="text-center p-8 text-muted-foreground space-y-4">
                <p className="flex items-center justify-center gap-1.5 text-sm uppercase tracking-wider font-semibold">
                    Made with <Heart className="h-5 w-5 text-red-500" /> by Shan &amp; Gemini
                </p>
                <div className="flex items-center justify-center gap-6">
                    <a href="https://www.linkedin.com/in/ianjiteshan" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                        <Linkedin className="h-6 w-6" />
                        <span className="sr-only">LinkedIn</span>
                    </a>
                    <a href="https://www.instagram.com/ianjiteshan" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                        <Instagram className="h-6 w-6" />
                        <span className="sr-only">Instagram</span>
                    </a>
                    <a href="mailto:anjiteshshandilya@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                        <Mail className="h-6 w-6" />
                        <span className="sr-only">Mail</span>
                    </a>
                </div>
            </footer>
        </div>
    );
}


export default function DeploymentHelperPage() {
    const [showWelcomeBanner, setShowWelcomeBanner] = useState(true);

    if (showWelcomeBanner) {
        return <WelcomeBanner onDismiss={() => setShowWelcomeBanner(false)} />;
    }

    return <AppContent />;
}
