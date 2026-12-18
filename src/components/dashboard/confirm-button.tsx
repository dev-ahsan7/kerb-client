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

type ConfirmButtonProps = {
  label: string;
  title: string;
  text: string;
  // What to send to the server after the click on yes
  method: 'PATCH' | 'DELETE';
  path: string;
  successMessage: string;
  // Where to go when this page no longer exists
  nextPage?: string;
};

// Asks once more before something that can't be undone
export function ConfirmButton(props: ConfirmButtonProps) {
  const { label, title, text, method, path, successMessage, nextPage } = props;
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleConfirm = async () => {
    setIsSending(true);
    try {
      await sendWithToken(method, path);
      toast.success(successMessage);
      if (nextPage) router.push(nextPage);
    } catch (error) {
      toast.error((error as Error).message);
    }
    setIsSending(false);
    setOpen(false);
    // Also after an error, because someone else may have changed it
    router.refresh();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="destructive" />}>{label}</DialogTrigger>
      <DialogContent>
        <div>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="mt-2">{text}</DialogDescription>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isSending}>
            Keep it
          </Button>
          <Button
            className="bg-destructive hover:bg-destructive/85"
            onClick={handleConfirm}
            disabled={isSending}
          >
            {isSending && <Spinner />}
            {label}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
