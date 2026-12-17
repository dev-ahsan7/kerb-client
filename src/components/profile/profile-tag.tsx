'use client';
import { MotionConfig, motion } from 'motion/react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type ProfileTagProps = {
  name: string;
  phone: string;
  image?: string | null;
  // For example "Customer since December 2026"
  since: string;
  children: React.ReactNode;
};

// A name badge on a strap. It shows the new name and phone while the user types.
export function ProfileTag({ name, phone, image, since, children }: ProfileTagProps) {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-signal px-5 pb-8 sm:px-8 lg:sticky lg:top-22 xl:pb-10">
      <MotionConfig reducedMotion="user">
        <motion.div
          initial={{ rotate: -7 }}
          animate={{ rotate: 0 }}
          transition={{ type: 'spring', stiffness: 50, damping: 4, delay: 0.1 }}
          className="mx-auto max-w-80 origin-top"
        >
          <span className="mx-auto block h-14 w-7 bg-primary" />
          <div className="-mt-3 rounded-[2rem] bg-forest p-5 text-white">
            <span className="mx-auto block h-3 w-16 rounded-full bg-signal" />
            <div className="relative mt-5">
              <Avatar className="aspect-square h-auto w-full rounded-3xl after:hidden">
                <AvatarImage
                  referrerPolicy="no-referrer"
                  src={image ?? undefined}
                  alt="Your profile photo"
                  className="rounded-3xl"
                />
                <AvatarFallback className="rounded-3xl bg-primary text-8xl leading-none tracking-[-0.04em] text-signal uppercase">
                  {name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              {children}
            </div>
            <p className="mt-4 line-clamp-2 py-1 text-3xl leading-[1.1] tracking-[-0.03em] wrap-anywhere">
              {name || 'Your name'}
            </p>
            <p className="mt-1 truncate text-white/80">{phone || 'No phone number yet'}</p>
            <p className="mt-5 border-t border-white/20 pt-4 text-sm text-white/70">{since}</p>
          </div>
        </motion.div>
      </MotionConfig>
    </div>
  );
}
