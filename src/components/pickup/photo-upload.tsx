'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ImagePlus, X } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';
import { getImageError, imageTypes } from '@/lib/validate';

type PhotoUploadProps = {
  id: string;
  value: string;
  onChange: (url: string) => void;
};

// Uploads the photo right away and gives back its link
export function PhotoUpload({ id, value, onChange }: PhotoUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Empty the input, so the same file can be picked again
    e.target.value = '';
    if (!file) return;

    const fileError = getImageError(file);
    setError(fileError);
    if (fileError) return;

    setIsUploading(true);
    const body = new FormData();
    body.append('image', file);
    try {
      const response = await fetch('/api/upload', { method: 'POST', body });
      const result = await response.json();
      if (response.ok) onChange(result.url);
      else setError(result.message);
    } catch {
      setError('We could not upload this photo. Please try again.');
    }
    setIsUploading(false);
  };

  if (value) {
    return (
      <div className="relative h-32 overflow-hidden rounded-2xl">
        <Image src={value} alt="Your photo" fill sizes="400px" className="object-cover" />
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Remove photo"
          className="absolute top-2 right-2 grid size-9 place-items-center rounded-full bg-card transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>
    );
  }

  return (
    <div>
      <label
        htmlFor={id}
        className="flex h-32 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-input text-sm transition-colors duration-300 hover:border-primary hover:bg-muted has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50"
      >
        {isUploading ? (
          <Spinner className="size-5 text-primary" />
        ) : (
          <ImagePlus className="size-5 text-primary" strokeWidth={1.6} aria-hidden />
        )}
        <span aria-live="polite">{isUploading ? 'Uploading...' : 'Add a photo'}</span>
        <span className="text-muted-foreground">JPG, PNG or WebP, up to 4 MB</span>
        <input
          id={id}
          type="file"
          accept={imageTypes.join(',')}
          onChange={handleChange}
          disabled={isUploading}
          className="sr-only"
        />
      </label>
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
