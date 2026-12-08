import { use } from 'react';
import { Link } from '@tanstack/react-router';
import Markdown, { type Components } from 'react-markdown';
import { Skeleton } from '@/components/ui/skeleton';
import { getMarkdown } from '@/lib/content';

const markdownComponents: Components = {
  a: ({ node, ...props }) => {
    // react-markdown's extra `node` prop must not reach the DOM element.
    void node;
    const { href, children, ...rest } = props;
    if (href === '/about') {
      return (
        <Link to='/about' {...rest}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  },
};

export function MarkdownContent({ filepath }: { filepath: string }) {
  const text = use(getMarkdown(filepath));
  return text ? (
    <Markdown components={markdownComponents}>{text}</Markdown>
  ) : null;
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
