import Link from 'next/link';
import {
  CalendarCheck,
  CircleX,
  PackagePlus,
  ReceiptText,
  Recycle,
  ThumbsUp,
  Truck,
  Wallet,
} from 'lucide-react';
import { formatTimeAgo } from '@/lib/format';
import type { Notification } from '@/lib/types';

const icons: Record<string, typeof Truck> = {
  REQUESTED: PackagePlus,
  APPROVED: ThumbsUp,
  SCHEDULED: CalendarCheck,
  COLLECTED: Truck,
  AWAITING_PAYMENT: ReceiptText,
  PAID: Wallet,
  COMPLETED: Recycle,
  REJECTED: CircleX,
  CANCELLED: CircleX,
};

type NotificationItemProps = { item: Notification; onOpen: () => void };

export function NotificationItem({ item, onOpen }: NotificationItemProps) {
  const Icon = icons[item.status];

  return (
    <li>
      <Link
        href={item.link}
        onClick={onOpen}
        className="flex gap-3.5 rounded-2xl p-3 transition-colors duration-300 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span
          className={`grid size-10 shrink-0 place-items-center rounded-full ${
            item.isRead ? 'bg-muted text-muted-foreground' : 'bg-signal text-forest'
          }`}
        >
          <Icon className="size-4.5" strokeWidth={1.8} aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className={`block ${item.isRead ? '' : 'font-medium'}`}>
            {!item.isRead && <span className="sr-only">New: </span>}
            {item.title}
          </span>
          <span className="mt-0.5 block text-[0.95rem] leading-6 break-words text-muted-foreground">
            {item.message}
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">
            {item.requestNumber}, {formatTimeAgo(item.createdAt)}
          </span>
        </span>
        {!item.isRead && (
          <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" aria-hidden />
        )}
      </Link>
    </li>
  );
}
