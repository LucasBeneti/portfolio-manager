import { use } from 'react';
import Markdown from 'react-markdown';
import { Skeleton } from '@/components/ui/skeleton';
import { getMarkdown } from '@/lib/content';

export function MarkdownContent({ filepath }: { filepath: string }) {
  const text = use(getMarkdown(filepath));
  return text ? <Markdown>{text}</Markdown> : null;
}

export function MarkdownSkeleton() {
  return (
    <div className='flex min-h-64 flex-col gap-3' aria-hidden='true'>
      <Skeleton className='h-8 w-2/3' />
      <Skeleton className='h-4 w-full' />
      <Skeleton className='h-4 w-full' />
      <Skeleton className='h-4 w-4/5' />
      <Skeleton className='h-4 w-1/2' />
    </div>
  );
}
