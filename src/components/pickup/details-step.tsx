import { DatePicker } from '@/components/pickup/date-picker';
import { TimeSlots } from '@/components/pickup/time-slots';
import { Field } from '@/components/shared/field';
import { Input } from '@/components/ui/input';
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { Textarea } from '@/components/ui/textarea';
import type { Area, PickupDetails } from '@/lib/types';

type DetailsStepProps = {
  areas: Area[];
  details: PickupDetails;
  errors: Record<string, string>;
  onUpdate: (change: Partial<PickupDetails>) => void;
};

export function DetailsStep({ areas, details, errors, onUpdate }: DetailsStepProps) {
  const cities = [...new Set(areas.map((area) => area.city))];
  const area = areas.find((option) => option._id === details.areaId);

  return (
    <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
      <div className="space-y-6">
        <Field id="address" label="Pickup address" error={errors.address}>
          <Input
            id="address"
            autoComplete="street-address"
            placeholder="House 12, Road 4, Flat 3A"
            maxLength={300}
            value={details.address}
            onChange={(e) => onUpdate({ address: e.target.value })}
            aria-invalid={Boolean(errors.address)}
            aria-describedby="address-note"
          />
        </Field>
        <Field id="area" label="Area" error={errors.areaId} hint={area?.description}>
          <NativeSelect
            id="area"
            className="w-full"
            value={details.areaId}
            onChange={(e) => onUpdate({ areaId: e.target.value })}
            aria-invalid={Boolean(errors.areaId)}
            aria-describedby="area-note"
          >
            <NativeSelectOption value="">Choose your area</NativeSelectOption>
            {cities.map((city) => (
              <NativeSelectOptGroup key={city} label={city}>
                {areas
                  .filter((option) => option.city === city)
                  .map((option) => (
                    <NativeSelectOption key={option._id} value={option._id}>
                      {option.name}
                    </NativeSelectOption>
                  ))}
              </NativeSelectOptGroup>
            ))}
          </NativeSelect>
        </Field>
        <Field
          id="phone"
          label="Phone number"
          error={errors.phone}
          hint="The operator calls this number if they cannot find you."
        >
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="01700 000000"
            value={details.phone}
            onChange={(e) => onUpdate({ phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby="phone-note"
          />
        </Field>
        <Field id="instructions" label="Instructions (optional)">
          <Textarea
            id="instructions"
            placeholder="The bags are behind the gate"
            maxLength={500}
            value={details.instructions}
            onChange={(e) => onUpdate({ instructions: e.target.value })}
          />
        </Field>
      </div>

      <div className="space-y-6">
        <DatePicker
          value={details.preferredDate}
          error={errors.preferredDate}
          onChange={(preferredDate) => onUpdate({ preferredDate })}
        />
        <TimeSlots
          value={details.timeSlot}
          error={errors.timeSlot}
          onChange={(timeSlot) => onUpdate({ timeSlot })}
        />
      </div>
    </div>
  );
}
