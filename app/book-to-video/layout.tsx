import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book to Video — Turn Your Book Into a Film or Animated Series',
  description:
    'Turn your book into a film or animated video series with Duck Book Writers.',
  alternates: { canonical: 'https://www.duckbookwriters.com/book-to-video' },
};

export default function BookToVideoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
