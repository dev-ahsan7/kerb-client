'use client';
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Spinner } from '@/components/ui/spinner';
import { authClient } from '@/lib/auth-client';
import { uploadPhoto } from '@/lib/upload-photo';
import { imageTypes } from '@/lib/validate';

const buttonStyle =
  'flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-white text-sm whitespace-nowrap font-medium text-forest transition-colors duration-300 outline-none hover:bg-signal';

// The buttons on the photo. A new photo is saved right away.
export function ProfilePhoto({ hasPhoto }: { hasPhoto: boolean }) {
  const router = useRouter();
  const [isSaving, startSaving] = useTransition();

  const savePhoto = (file: File | null) => {
    startSaving(async () => {
      try {
        const image = file ? await uploadPhoto(file) : null;
        const { error } = await authClient.updateUser({ image });
        if (error) throw new Error(error.message);
        toast.success(file ? 'Your new photo is saved.' : 'Your photo is removed.');
        router.refresh();
      } catch (error) {
        toast.error((error as Error).message || 'We could not save this. Please try again.');
      }
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Empty the input, so the same file can be picked again
    e.target.value = '';
    if (file) savePhoto(file);
  };

  return (
    <div className="absolute inset-x-3 bottom-3 flex justify-end gap-2">
      <label className={`${buttonStyle} px-4 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-signal`}>
        {isSaving ? <Spinner /> : <Camera className="size-4" aria-hidden />}
        <span aria-live="polite">
          {isSaving ? 'Saving...' : hasPhoto ? 'New photo' : 'Add a photo'}
        </span>
        <input
          type="file"
          accept={imageTypes.join(',')}
          onChange={handleChange}
          disabled={isSaving}
          className="sr-only"
        />
      </label>
      {hasPhoto && (
        <button
          type="button"
          aria-label="Remove photo"
          onClick={() => savePhoto(null)}
          disabled={isSaving}
          className={`${buttonStyle} w-11 shrink-0 focus-visible:ring-3 focus-visible:ring-signal disabled:opacity-60`}
        >
          <Trash2 className="size-4" aria-hidden />
        </button>
      )}
    </div>
  );
}
