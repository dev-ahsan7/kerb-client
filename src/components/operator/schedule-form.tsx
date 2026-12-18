'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { FormError } from '@/components/auth/form-error';
import { DatePicker } from '@/components/pickup/date-picker';
import { TimeSlots } from '@/components/pickup/time-slots';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { getToday } from '@/lib/pickup';
import { getPickupDate } from '@/lib/requests';
import { sendWithToken } from '@/lib/send-with-token';
import type { CollectionRequest } from '@/lib/types';

export function ScheduleForm({ request }: { request: CollectionRequest }) {
  const router = useRouter();
  // Empty until the operator picks something else than the customer asked for
  const [newDate, setNewDate] = useState('');
  const [newSlot, setNewSlot] = useState('');
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const isNew = request.status === 'APPROVED';
  // A day in the past can't be confirmed any more
  const oldDate = getPickupDate(request);
  const date = newDate || (oldDate >= getToday() ? oldDate : '');
  const slot = newSlot || (request.scheduledSlot ?? request.timeSlot);

  // Next.js keeps this page in the background, so forget the changes when the operator leaves
  useEffect(
    () => () => {
      setNewDate('');
      setNewSlot('');
      setError('');
    },
    [],
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setIsSaving(true);
    try {
      await sendWithToken('PATCH', `/operator/requests/${request._id}/schedule`, {
        scheduledDate: date,
        scheduledSlot: slot,
      });
      toast.success(isNew ? 'The pickup is scheduled.' : 'The new time is saved.');
      router.refresh();
    } catch (error) {
      setError((error as Error).message);
    }
    setIsSaving(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormError message={error} />
      <div className="grid gap-x-8 gap-y-6 md:grid-cols-[1.3fr_1fr]">
        <DatePicker value={date} onChange={setNewDate} withToday />
        <TimeSlots value={slot} onChange={setNewSlot} />
      </div>
      <Button type="submit" size="lg" className="mt-6" disabled={isSaving}>
        {isSaving && <Spinner />}
        {isNew ? 'Confirm pickup' : 'Save new time'}
      </Button>
    </form>
  );
}
