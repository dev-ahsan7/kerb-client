'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Field } from '@/components/shared/field';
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
import { Textarea } from '@/components/ui/textarea';
import { sendWithToken } from '@/lib/send-with-token';

export function RejectRequest({ id }: { id: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleOpen = (isOpen: boolean) => {
    setOpen(isOpen);
    setReason('');
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!reason.trim()) {
      setError('Please write a reason.');
      document.getElementById('reason')?.focus();
      return;
    }
    setIsSending(true);
    try {
      await sendWithToken('PATCH', `/admin/requests/${id}/reject`, { reason });
      toast.success('The request is rejected.');
      handleOpen(false);
      router.refresh();
    } catch (error) {
      // The dialog stays open, so the reason is not lost
      setError((error as Error).message);
    }
    setIsSending(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogTrigger render={<Button variant="outline" size="lg" />}>Reject</DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit} noValidate className="grid gap-6">
          <div>
            <DialogTitle>Reject this request?</DialogTitle>
            <DialogDescription className="mt-2">
              The customer reads your reason on their request page. You cannot undo this.
            </DialogDescription>
          </div>
          <Field id="reason" label="Reason" error={error}>
            <Textarea
              id="reason"
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                setError('');
              }}
              maxLength={300}
              placeholder="We cannot take building waste"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'reason-note' : undefined}
            />
          </Field>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpen(false)}
              disabled={isSending}
            >
              Go back
            </Button>
            <Button
              type="submit"
              className="bg-destructive hover:bg-destructive/85"
              disabled={isSending}
            >
              {isSending && <Spinner />}
              Reject request
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
