'use client';

import type { SuggestDeploymentOptionsOutput } from '@/ai/flows/suggest-deployment-options';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Book, Download, FileCode, Info, ListChecks } from 'lucide-react';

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

export function DeploymentOptionsDisplay({ data }: { data: SuggestDeploymentOptionsOutput }) {
  const handleDownload = () => {
    if (!data.configurationExport) return;
    const blob = new Blob([data.configurationExport], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'deployment-config.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <ResultSection title="Suggested Options" icon={<Info className="h-5 w-5" />}>
        {parseContent(data.suggestedOptions)}
      </ResultSection>
      <Separator />
      <ResultSection title="Deployment Steps" icon={<ListChecks className="h-5 w-5" />}>
        <div className="whitespace-pre-wrap font-sans">{data.steps}</div>
      </ResultSection>
      <Separator />
      <ResultSection title="Documentation" icon={<Book className="h-5 w-5" />}>
        {parseContent(data.documentationLinks)}
      </ResultSection>
      {data.configurationExport && <>
        <Separator />
        <ResultSection title="Configuration File" icon={<FileCode className="h-5 w-5" />}>
            <div className="relative">
                <Button onClick={handleDownload} size="sm" variant="outline" className="absolute top-2 right-2 z-10">
                    <Download className="h-3 w-3 mr-1" />
                    Download
                </Button>
                <pre className="font-code bg-muted p-4 rounded-md overflow-x-auto text-sm w-full">
                    <code>{data.configurationExport}</code>
                </pre>
            </div>
        </ResultSection>
      </>
    }
    </div>
  );
}
