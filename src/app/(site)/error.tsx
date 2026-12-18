'use client';
import { ErrorPanel } from '@/components/errors/error-panel';

export default function SiteError({ retry }: { retry: () => void }) {
  return (
    <div className="px-3 pb-3">
      <ErrorPanel
        code={500}
        title="We broke down on the way"
        text="Something went wrong on our side, not yours. Please try again in a moment."
        link={{ label: 'Go to the home page', href: '/' }}
        onRetry={() => retry()}
      />
    </div>
  );
}
