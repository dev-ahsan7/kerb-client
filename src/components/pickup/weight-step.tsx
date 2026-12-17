import { Minus, Plus } from 'lucide-react';
import { PhotoUpload } from '@/components/pickup/photo-upload';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatPrice } from '@/lib/format';
import { getFee, maxWeight } from '@/lib/pickup';
import type { Category, PickupItem } from '@/lib/types';

type WeightStepProps = {
  categories: Category[];
  items: PickupItem[];
  errors: Record<string, string>;
  onUpdate: (id: string, change: Partial<PickupItem>) => void;
};

export function WeightStep({ categories, items, errors, onUpdate }: WeightStepProps) {
  // The buttons add or remove one kilo
  const changeWeight = (item: PickupItem, kilos: number) => {
    const weight = (Number(item.weight) || 0) + kilos;
    onUpdate(item.categoryId, { weight: String(Math.min(Math.max(weight, 1), maxWeight)) });
  };

  return (
    <ul className="space-y-3">
      {items.map((item) => {
        const id = item.categoryId;
        const category = categories.find((option) => option._id === id)!;
        return (
          <li key={id} className="rounded-3xl border p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-lg">{category.name}</h3>
              <p className="text-sm text-muted-foreground tabular-nums">
                {formatPrice(getFee(item, category))}
              </p>
            </div>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <div className="space-y-5">
                <Field id={`weight-${id}`} label="Estimated weight in kg" error={errors[id]}>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="size-11"
                      aria-label={`Less ${category.name}`}
                      onClick={() => changeWeight(item, -1)}
                    >
                      <Minus aria-hidden />
                    </Button>
                    <Input
                      id={`weight-${id}`}
                      inputMode="decimal"
                      autoComplete="off"
                      placeholder="0"
                      maxLength={7}
                      value={item.weight}
                      onChange={(e) => onUpdate(id, { weight: e.target.value.replace(',', '.') })}
                      aria-invalid={Boolean(errors[id])}
                      aria-describedby={`weight-${id}-note`}
                      className="text-center tabular-nums"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      className="size-11"
                      aria-label={`More ${category.name}`}
                      onClick={() => changeWeight(item, 1)}
                    >
                      <Plus aria-hidden />
                    </Button>
                  </div>
                </Field>
                <Field id={`description-${id}`} label="Description (optional)">
                  <Input
                    id={`description-${id}`}
                    placeholder="2 bags, rinsed"
                    maxLength={300}
                    value={item.description}
                    onChange={(e) => onUpdate(id, { description: e.target.value })}
                  />
                </Field>
              </div>
              <div className="space-y-2">
                <p className="text-sm leading-none font-medium">Photo (optional)</p>
                <PhotoUpload
                  id={`photo-${id}`}
                  value={item.image}
                  onChange={(image) => onUpdate(id, { image })}
                />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
