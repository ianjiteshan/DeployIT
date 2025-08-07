'use client';

import type { ProvideDeploymentGuidanceOutput } from '@/ai/flows/provide-deployment-guidance';
import { Separator } from '@/components/ui/separator';
import { Book, FileCode, ListChecks, Wand2 } from 'lucide-react';

function ResultSection({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
    return (
        <div>
            <div className="flex items-center gap-3 mb-3">
                <div className="flex-shrink-0 text-primary">{icon}</div>
                <h3 className="font-semibold text-lg font-headline">{title}</h3>
            </div>
            <div className="text-sm text-foreground/80 pl-9 prose prose-sm prose-p:my-1 prose-ul:my-1 prose-li:my-0.5 max-w-none">{children}</div>
        </div>
    );
}

const parseContent = (content: string) => {
    return content.split('\n').map((line, index) => {
        const linkRegex = /\[(.*?)\]\((.*?)\)/g;
        let lastIndex = 0;
        const parts: (string | JSX.Element)[] = [];
        let match;

        while ((match = linkRegex.exec(line)) !== null) {
            if (match.index > lastIndex) {
                parts.push(line.substring(lastIndex, match.index));
            }
            parts.push(<a key={`${index}-${lastIndex}`} href={match[2]} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{match[1]}</a>);
            lastIndex = match.index + match[0].length;
        }

        if (lastIndex < line.length) {
            parts.push(line.substring(lastIndex));
        }
        
        return <p key={index}>{parts}</p>;
    });
}

export function DeploymentGuidanceDisplay({ data }: { data: ProvideDeploymentGuidanceOutput }) {

    return (
        <div className="space-y-6">
            {data.deploymentGuidance && (
                <>
                    <ResultSection title="Deployment Guidance" icon={<ListChecks className="h-5 w-5" />}>
                        <div className="whitespace-pre-wrap font-sans">{data.deploymentGuidance}</div>
                    </ResultSection>
                    <Separator />
                </>
            )}
            {data.improvementSuggestions && (
                <>
                    <ResultSection title="Improvement Suggestions" icon={<Wand2 className="h-5 w-5" />}>
                        {parseContent(data.improvementSuggestions)}
                    </ResultSection>
                    <Separator />
                </>
            )}
            {data.documentationLinks && (
                <>
                    <ResultSection title="Documentation" icon={<Book className="h-5 w-5" />}>
                        {parseContent(data.documentationLinks)}
                    </ResultSection>
                    <Separator />
                </>
            )}
            {data.suggestedConfiguration && (
                <ResultSection title="Suggested Configuration" icon={<FileCode className="h-5 w-5" />}>
                    <pre className="font-code bg-muted p-4 rounded-md overflow-x-auto text-sm">
                        <code>{data.suggestedConfiguration}</code>
                    </pre>
                </ResultSection>
            )}
        </div>
    );
}
