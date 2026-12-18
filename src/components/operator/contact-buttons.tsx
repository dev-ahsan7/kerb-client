import { MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { CollectionRequest } from '@/lib/types';

type ContactButtonsProps = { request: CollectionRequest; dark?: boolean };

// Call the customer, or open the address in Google Maps
export function ContactButtons({ request, dark = false }: ContactButtonsProps) {
  const { customer, address, areaName, city } = request;
  const place = encodeURIComponent(`${address}, ${areaName}, ${city}`);

  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {customer.phone && (
        <Button
          size="lg"
          variant="signal"
          render={
            <a
              href={`tel:${customer.phone.replaceAll(' ', '')}`}
              aria-label={`Call ${customer.name}`}
            />
          }
          nativeButton={false}
        >
          <Phone aria-hidden />
          Call
        </Button>
      )}
      <Button
        size="lg"
        variant={dark ? 'default' : 'outline'}
        className={dark ? 'bg-white/10 text-white hover:bg-white/20' : ''}
        render={
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${place}`}
            target="_blank"
            rel="noreferrer"
          />
        }
        nativeButton={false}
      >
        <MapPin aria-hidden />
        Open map
      </Button>
    </div>
  );
}
