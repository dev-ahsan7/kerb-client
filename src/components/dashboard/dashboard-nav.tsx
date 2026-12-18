'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowLeft,
  Factory,
  LayoutDashboard,
  ListChecks,
  MapPin,
  Menu,
  PackagePlus,
  Recycle,
  Truck,
  UserRound,
  Wallet,
} from 'lucide-react';
import { Logo } from '@/components/layout/logo';
import { UserMenu } from '@/components/layout/user-menu';
import { NotificationBell } from '@/components/notifications/notification-bell';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { authClient } from '@/lib/auth-client';

const links = {
  customer: [
    { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Request Pickup', href: '/dashboard/request-pickup', icon: PackagePlus },
    { label: 'My Requests', href: '/dashboard/requests', icon: ListChecks },
    { label: 'Payments', href: '/dashboard/payments', icon: Wallet },
    { label: 'Profile', href: '/dashboard/profile', icon: UserRound },
  ],
  operator: [
    { label: 'Overview', href: '/operator/dashboard', icon: LayoutDashboard },
    { label: 'Requests', href: '/operator/requests', icon: ListChecks },
    { label: 'Recycling', href: '/operator/recycling', icon: Recycle },
    { label: 'Profile', href: '/operator/profile', icon: UserRound },
  ],
  admin: [
    { label: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Requests', href: '/admin/requests', icon: ListChecks },
    { label: 'Categories', href: '/admin/categories', icon: Recycle },
    { label: 'Operators', href: '/admin/operators', icon: Truck },
    { label: 'Service areas', href: '/admin/areas', icon: MapPin },
    { label: 'Recycling centers', href: '/admin/recycling-centers', icon: Factory },
    { label: 'Profile', href: '/admin/profile', icon: UserRound },
  ],
};

export function DashboardNav({ role }: { role: keyof typeof links }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = authClient.useSession();

  // A details page keeps its list active, but Overview only matches itself
  const isActive = (href: string) =>
    pathname === href || (href !== links[role][0].href && pathname.startsWith(`${href}/`));

  // The same links are used in the sidebar and in the phone menu
  const navLinks = (
    <nav aria-label="Dashboard" className="flex flex-1 flex-col gap-1 text-[0.95rem]">
      {links[role].map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => setMenuOpen(false)}
          aria-current={isActive(link.href) ? 'page' : undefined}
          className={`flex h-12 items-center gap-3 rounded-full px-4 transition-colors duration-300 outline-none focus-visible:ring-3 focus-visible:ring-signal/60 ${
            isActive(link.href)
              ? 'bg-signal font-medium text-forest'
              : 'text-white/75 hover:bg-white/10 hover:text-white'
          }`}
        >
          <link.icon className="size-4.5" strokeWidth={1.8} aria-hidden />
          {link.label}
        </Link>
      ))}
      <Link
        href="/"
        className="group mt-auto flex h-12 items-center gap-3 rounded-full px-4 text-white/75 transition-colors duration-300 outline-none hover:text-white focus-visible:ring-3 focus-visible:ring-signal/60"
      >
        <ArrowLeft
          className="size-4.5 transition-transform duration-300 group-hover:-translate-x-1"
          strokeWidth={1.8}
          aria-hidden
        />
        Back to website
      </Link>
    </nav>
  );

  return (
    <>
      <aside className="fixed inset-y-3 left-3 hidden w-66 flex-col overflow-y-auto rounded-[2rem] bg-forest p-4 lg:flex">
        <div className="px-3 pt-3 pb-8">
          <Logo light />
        </div>
        {navLinks}
      </aside>

      <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                render={<Button variant="outline" size="icon" aria-label="Open dashboard menu" />}
              >
                <Menu aria-hidden />
              </SheetTrigger>
              <SheetContent side="left" className="w-72 border-0 bg-forest p-4 text-white">
                <SheetHeader className="px-3 pt-3 pb-4">
                  <SheetTitle className="sr-only">Dashboard menu</SheetTitle>
                  <Logo light />
                </SheetHeader>
                {navLinks}
              </SheetContent>
            </Sheet>
            <Logo />
          </div>
          {session ? (
            <div className="ml-auto flex items-center gap-2">
              <NotificationBell />
              <UserMenu user={session.user} />
            </div>
          ) : (
            <div className="ml-auto h-10 w-24 animate-pulse rounded-full bg-muted" />
          )}
        </div>
      </header>
    </>
  );
}
