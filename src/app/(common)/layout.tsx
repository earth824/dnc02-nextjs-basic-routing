import Link from 'next/link';
import { ReactNode } from 'react';

type CommonLayoutProps = {
  children: ReactNode;
};

export default function CommonLayout({ children }: CommonLayoutProps) {
  return (
    <div>
      <nav className="flex px-4 py-2 bg-gray-300 gap-6">
        <Link href="/about">About</Link>
        <Link href="/about/co-founder">Co Founder</Link>
        <Link href="/product/123456">Product Item</Link>
      </nav>
      {children}
    </div>
  );
}
