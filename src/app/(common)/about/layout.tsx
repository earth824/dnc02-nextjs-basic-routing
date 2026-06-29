import Link from 'next/link';
import { ReactNode } from 'react';

type AboutLayoutProps = {
  children: ReactNode;
};

export default function AboutLayout({ children }: AboutLayoutProps) {
  return (
    <div>
      <header>About Header</header>
      <div>{children}</div>
    </div>
  );
}
