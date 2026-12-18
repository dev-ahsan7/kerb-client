'use client';
import { useState } from 'react';
import { OperatorPicker } from '@/components/admin/operator-picker';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { OperatorChoice } from '@/lib/types';

type ChangeOperatorProps = { requestId: string; isScheduled: boolean; operators: OperatorChoice[] };

export function ChangeOperator({ requestId, isScheduled, operators }: ChangeOperatorProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Change operator</DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <div>
          <DialogTitle>Who takes over?</DialogTitle>
          <DialogDescription className="mt-2">
            {isScheduled
              ? 'The new operator has to confirm the day and time again.'
              : 'The new operator confirms the day and time.'}
          </DialogDescription>
        </div>
        <OperatorPicker
          requestId={requestId}
          operators={operators}
          buttonLabel="Change operator"
          onDone={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
