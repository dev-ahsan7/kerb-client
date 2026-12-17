import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from '@/components/layout/logo';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Categories', href: '/waste-categories' },
  { label: 'Request Pickup', href: '/dashboard/request-pickup' },
];

const categories = ['Plastic', 'Paper & Cardboard', 'Glass', 'Metal', 'E-waste', 'Organic'];

// Brand icons are not in lucide, so these are the official shapes
const socials = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com',
    path: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z',
  },
  {
    label: 'X',
    href: 'https://x.com',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com',
    path: 'M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z',
  },
];

export function SiteFooter() {
  return (
    <footer className="px-3 pb-3">
      <div className="rounded-[2rem] bg-forest text-white">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
            <div>
              <Logo light />
              <p className="mt-5 max-w-xs leading-7 text-white/70">
                Waste collection for homes and businesses. We pick it up, weigh it,
                sort it and show you what was recycled.
              </p>
              <ul className="mt-6 flex gap-2">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="grid size-10 place-items-center rounded-full bg-white/10 transition-colors duration-300 hover:bg-signal hover:text-forest"
                    >
                      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
                        <path d={social.path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-base tracking-normal text-white">Explore</h2>
              <ul className="mt-5 space-y-3 text-white/70">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-signal">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-base tracking-normal text-white">We collect</h2>
              <ul className="mt-5 space-y-3 text-white/70">
                {categories.map((category) => (
                  <li key={category}>
                    <Link href="/waste-categories" className="transition-colors hover:text-signal">
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-base tracking-normal text-white">Contact</h2>
              <ul className="mt-5 space-y-3 text-white/70">
                <li className="flex gap-3">
                  <Mail className="mt-1 size-4 shrink-0" aria-hidden />
                  <a href="mailto:hello@kerb.example" className="hover:text-signal">
                    hello@kerb.example
                  </a>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-1 size-4 shrink-0" aria-hidden />
                  <a href="tel:+8801700000000" className="hover:text-signal">
                    +880 1700 000000
                  </a>
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-1 size-4 shrink-0" aria-hidden />
                  Satmasjid Road, Dhanmondi, Dhaka
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Kerb. All rights reserved.</p>
            <ul className="flex gap-6">
              <li>
                <Link href="/privacy-policy" className="hover:text-signal">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-signal">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
