'use client';
import { ErrorPanel } from '@/components/errors/error-panel';

export default function DashboardError({ retry }: { retry: () => void }) {
  return (
    <ErrorPanel
      code={500}
      title="We could not load this page"
      text="Our server did not answer. Please try again in a moment, nothing is lost."
      link={{ label: 'Go to the home page', href: '/' }}
      onRetry={() => retry()}
    />
  );
}
