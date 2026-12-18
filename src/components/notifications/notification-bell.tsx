'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bell } from 'lucide-react';
import { toast } from 'sonner';
import { NotificationItem } from '@/components/notifications/notification-item';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover';
import { sendWithToken } from '@/lib/send-with-token';
import type { NotificationList } from '@/lib/types';

const pageSize = 10;

export function NotificationBell() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [limit, setLimit] = useState(pageSize);
  const [list, setList] = useState<NotificationList | null>(null);
  const [hasError, setHasError] = useState(false);
  // Changes only when something new comes in
  const newestId = useRef<string>(undefined);

  // Loads the list now, then every 30 seconds and when the user comes back to this tab
  useEffect(() => {
    let isActive = true;

    const load = async () => {
      if (document.hidden) return;
      try {
        const result: NotificationList = await sendWithToken(
          'GET',
          `/notifications?limit=${limit}`,
        );
        if (!isActive) return;
        setList(result);
        setHasError(false);

        // The page behind the bell shows the change too, without a reload
        const newest = result.notifications[0]?._id ?? '';
        if (newestId.current !== undefined && newest !== newestId.current) router.refresh();
        newestId.current = newest;
      } catch {
        if (isActive) setHasError(true);
      }
    };

    load();
    const timer = setInterval(load, 30000);
    document.addEventListener('visibilitychange', load);
    return () => {
      isActive = false;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', load);
    };
  }, [limit, router]);

  const notifications = list?.notifications ?? [];
  const unread = list?.unread ?? 0;

  const handleRead = (id: string) => {
    setOpen(false);
    const item = notifications.find((one) => one._id === id);
    if (!list || !item || item.isRead) return;
    setList({
      ...list,
      unread: unread - 1,
      notifications: notifications.map((one) => (one._id === id ? { ...one, isRead: true } : one)),
    });
    // When this fails it only stays new a bit longer
    sendWithToken('PATCH', `/notifications/${id}/read`).catch(() => {});
  };

  const handleReadAll = async () => {
    if (!list) return;
    setList({
      ...list,
      unread: 0,
      notifications: notifications.map((one) => ({ ...one, isRead: true })),
    });
    try {
      await sendWithToken('PATCH', '/notifications/read');
    } catch (error) {
      setList(list);
      toast.error((error as Error).message);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={unread > 0 ? `Notifications, ${unread} new` : 'Notifications'}
        className="relative grid size-10 shrink-0 place-items-center rounded-full border bg-card transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {/* The new key lets it ring again for every new notification */}
        <Bell
          key={notifications[0]?._id}
          className={`size-4.5 ${unread > 0 ? 'bell-ring' : ''}`}
          strokeWidth={1.8}
          aria-hidden
        />
        {unread > 0 && (
          <span
            className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-signal px-1 text-xs font-medium text-forest tabular-nums ring-2 ring-background"
            aria-hidden
          >
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={10}
        className="max-h-[min(38rem,var(--available-height))] w-[min(26rem,calc(100vw-2rem))] rounded-3xl shadow-xl"
      >
        <div className="flex min-h-16 items-center justify-between gap-4 pr-3 pl-5">
          <PopoverTitle className="text-xl">Notifications</PopoverTitle>
          {unread > 0 && (
            <Button variant="ghost" size="sm" onClick={handleReadAll}>
              Mark all as read
            </Button>
          )}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-2">
          {!list && !hasError && (
            <div role="status" aria-label="Loading your notifications" className="space-y-2 p-3">
              <div className="h-16 animate-pulse rounded-2xl bg-muted" />
              <div className="h-16 animate-pulse rounded-2xl bg-muted" />
            </div>
          )}
          {!list && hasError && (
            <p role="alert" className="px-3 pb-5 text-muted-foreground">
              We could not load your notifications. We will try again in a moment.
            </p>
          )}
          {list && notifications.length === 0 && (
            <p className="px-3 pb-5 text-muted-foreground">
              Nothing here yet. We tell you as soon as something happens with a request.
            </p>
          )}
          {list && notifications.length > 0 && (
            <ul>
              {notifications.map((item) => (
                <NotificationItem key={item._id} item={item} onOpen={() => handleRead(item._id)} />
              ))}
            </ul>
          )}
          {list && list.total > notifications.length && limit < 100 && (
            <Button
              variant="secondary"
              className="mt-2 w-full"
              onClick={() => setLimit(limit + pageSize)}
            >
              Show older
            </Button>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
