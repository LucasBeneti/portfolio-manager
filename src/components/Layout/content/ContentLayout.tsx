import type { PropsWithChildren } from 'react';

type ContentLayoutProps = PropsWithChildren<{
  isTextOnly?: boolean;
}>;

export function ContentLayout(props: ContentLayoutProps) {
  const { children } = props;
  return (
    <section
      className={`mx-auto flex w-full max-w-[var(--content-max)] flex-1 flex-col items-center px-4 py-4 text-foreground md:px-8 md:py-8`}
    >
      {children}
    </section>
  );
}
