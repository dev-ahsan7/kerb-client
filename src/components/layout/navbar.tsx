'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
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
import { getRole, roleHome } from '@/lib/roles';

const links = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Categories', href: '/waste-categories' },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  // The bar gets a background once the page scrolls
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // The Dashboard link depends on the role
  const navLinks = user
    ? [...links, { label: 'Dashboard', href: roleHome[getRole(user.role)] }]
    : links;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-background/85 shadow-[0_1px_0_var(--border)] backdrop-blur-xl' : ''
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]"
      >
        <div className="flex">
          <Logo />
        </div>

        <ul className="hidden items-center gap-1 text-sm lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
                className={`block rounded-full px-4 py-2 transition-colors duration-300 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${
                  pathname === link.href
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-2">
          {isPending && <div className="h-10 w-24 animate-pulse rounded-full bg-muted" />}
          {user && (
            <>
              <NotificationBell />
              <UserMenu user={user} />
            </>
          )}
          {!isPending && !user && (
            <div className="hidden items-center gap-2 sm:flex">
              <Button variant="ghost" render={<Link href="/login" />} nativeButton={false}>
                Login
              </Button>
              <Button render={<Link href="/register" />} nativeButton={false}>
                Register
              </Button>
            </div>
          )}

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open menu"
                  className="lg:hidden"
                />
              }
            >
              <Menu aria-hidden />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-background">
              <SheetHeader className="pb-2">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Logo />
              </SheetHeader>
              <ul className="flex flex-col px-4">
                {navLinks.map((link) => (
                  <li key={link.href} className="border-b">
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className={`block py-4 text-2xl tracking-[-0.03em] ${
                        pathname === link.href ? 'text-primary' : ''
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {!isPending && !user && (
                <div className="mt-4 grid grid-cols-2 gap-2 px-4">
                  <Button
                    size="lg"
                    variant="outline"
                    render={<Link href="/login" onClick={closeMenu} />}
                    nativeButton={false}
                  >
                    Login
                  </Button>
                  <Button
                    size="lg"
                    render={<Link href="/register" onClick={closeMenu} />}
                    nativeButton={false}
                  >
                    Register
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
