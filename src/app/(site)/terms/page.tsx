import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/legal/legal-page';
import { formatPrice } from '@/lib/format';
import { minFee } from '@/lib/pickup';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'The rules for booking a Kerb pickup: prices, cancelling, payment and safety.',
};

const short = [
  'You pay for the real weight, after we collect.',
  'The price per kilo is locked when you send your request.',
  'You can cancel for free until we collect.',
  'Never give us chemicals or medical waste.',
];

const sections: LegalSection[] = [
  {
    id: 'account',
    title: 'Your account',
    text: [
      'You need an account to book a pickup. Use your real name and a phone number we can reach, because the operator may call you from the street.',
      'Keep your password to yourself. We can deactivate an account that is used for false requests or that puts our operators at risk.',
    ],
  },
  {
    id: 'booking',
    title: 'Booking a pickup',
    text: [
      'You can book in every area on our website. Your request is a wish until we approve it and choose an operator. The operator then confirms the day and the time.',
      'We can reject a request, for example when the waste is not safe to carry. You will see the reason in your dashboard.',
    ],
  },
  {
    id: 'waste',
    title: 'What you can give us',
    text: [
      'We take the waste types on our Categories page. Keep each type in its own bag, clean and dry. Please do not add any of these:',
    ],
    list: [
      'Chemicals, paint, fuel or gas bottles',
      'Medical waste, needles or medicine',
      'Swollen or leaking batteries',
      'Anything that can burn, explode or hurt someone',
    ],
  },
  {
    id: 'price',
    title: 'Prices and fees',
    text: [
      'The fee you see while booking is an estimate. The operator weighs every waste type at your door, and the final fee is that weight times the price per kilo.',
      `We save the price per kilo when you send your request, so a later price change does not touch it. Every pickup costs at least ${formatPrice(minFee)}.`,
    ],
  },
  {
    id: 'payment',
    title: 'Payment',
    text: [
      'You pay online by card after the collection, on a secure page from Stripe. Your request is complete once you have paid and we have recycled your waste.',
      'Look at the scale with the operator, and say it right away if a weight seems wrong. It can be corrected until we send you the final fee.',
    ],
  },
  {
    id: 'cancelling',
    title: 'Cancelling',
    text: [
      'You can cancel for free in your dashboard until the waste is collected. After that, the fee has to be paid.',
      'Sometimes we have to cancel, for example because of the weather or a broken truck. You get a notification, and you pay nothing.',
    ],
  },
  {
    id: 'recycling',
    title: 'Recycling',
    text: [
      'Once we collect your waste, it belongs to us and we can not bring it back. Please check your bags for things you want to keep.',
      'We record how many kilos were recycled and how many could not be. How much that is depends on how clean and well sorted the waste was.',
    ],
  },
  {
    id: 'assistant',
    title: 'The AI assistant',
    text: [
      'Ask Kerb gives general help about waste and recycling, and it can be wrong. What counts is what you see in your dashboard and on this page.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    text: [
      'When we change these terms, we change the date at the end of this page. For a pickup you already booked, the old terms stay.',
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      text="The rules for your pickups, in plain words."
      updated="18 December 2026"
      short={short}
      sections={sections}
      otherPage={{ label: 'Privacy Policy', href: '/privacy-policy' }}
    />
  );
}
