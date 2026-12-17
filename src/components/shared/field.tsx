import { Label } from '@/components/ui/label';

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
};

// Label, input and the hint or error under it
export function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {(error || hint) && (
        <p
          id={`${id}-note`}
          className={`text-sm leading-5 ${error ? 'text-destructive' : 'text-muted-foreground'}`}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}
