'use client';

interface FooterLinksProps {
  className?: string;
}

export default function FooterLinks({ className = '' }: FooterLinksProps) {
  return (
    <div className={className} />
  );
}

