import type { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({ children, className = 'max-w-[1320px]' }: PageContainerProps) {
  return <main className={`mx-auto px-5 pb-20 lg:px-10 ${className}`}>{children}</main>;
}
