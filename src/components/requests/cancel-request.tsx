'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { sendWithToken } from '@/lib/send-with-token';

type CancelRequestProps = { id: string; requestNumber: string };

export function CancelRequest({ id, requestNumber }: CancelRequestProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleCancel = async () => {
    setIsSending(true);
    try {
      await sendWithToken('PATCH', `/requests/${id}/cancel`);
      toast.success('Your pickup is cancelled.');
    } catch (error) {
      toast.error((error as Error).message);
    }
    setIsSending(false);
    setOpen(false);
    // Also after an error, because the status may have changed
    router.refresh();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="destructive" />}>Cancel pickup</DialogTrigger>
      <DialogContent>
        <div>
          <DialogTitle>Cancel this pickup?</DialogTitle>
          <DialogDescription className="mt-2">
            {requestNumber} will be closed and nobody will come. It costs nothing, but you cannot
            undo it.
          </DialogDescription>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isSending}>
            Keep it
          </Button>
          <Button
            className="bg-destructive hover:bg-destructive/85"
            onClick={handleCancel}
            disabled={isSending}
          >
            {isSending && <Spinner />}
            Cancel pickup
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
