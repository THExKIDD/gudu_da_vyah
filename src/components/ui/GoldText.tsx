import type { ReactNode } from 'react';

interface GoldTextProps {
  children: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export function GoldText({
  children,
  className = '',
  as: Tag = 'span',
}: GoldTextProps) {
  return <Tag className={`gold-foil-text ${className}`}>{children}</Tag>;
}
