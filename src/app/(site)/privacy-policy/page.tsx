import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/legal/legal-page';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What Kerb knows about you, who can see it and what you can do about it.',
};

const short = [
  'We only ask for what we need to collect your waste.',
  'We do not sell your details and we show no ads.',
  'We never see your full card number.',
  'We do not save your chats with the assistant.',
];

const sections: LegalSection[] = [
  {
    id: 'collect',
    title: 'What we collect',
    text: ['This is everything we keep about you:'],
    list: [
      'Your name, email, phone number and profile photo',
      'Your password, scrambled so that nobody can read it',
      'Your pickups: address, waste types, weights, photos and notes',
      'Your payments: amount, date, card brand and the last four digits',
      'Your logins: the time, IP address and browser, to keep your account safe',
    ],
  },
  {
    id: 'use',
    title: 'How we use it',
    text: [
      'We use your details to plan the pickup, work out your fee, show you what was recycled and send you notifications on this website.',
      'We also count all pickups together, for example how many kilos of glass we collected in a month. Your name is not part of these numbers.',
    ],
  },
  {
    id: 'see',
    title: 'Who can see it',
    text: [
      'Our admins can see your account, your pickups and your payments. The operator of your pickup sees your name, phone number, address and what you wrote in the request.',
      'You see the name and phone number of your operator too. Recycling centers get your waste, but not your details.',
    ],
  },
  {
    id: 'partners',
    title: 'Companies that help us',
    text: ['Some parts of Kerb run on services from other companies. Each one only gets what it needs:'],
    list: [
      'Stripe takes your card payment',
      'Google logs you in, if you choose Continue with Google',
      'Google Gemini writes the answers of the assistant',
      'ImgBB stores the photos you upload',
      'MongoDB stores our database',
      'Vercel runs the website and the API',
    ],
  },
  {
    id: 'photos',
    title: 'Photos',
    text: [
      'A photo you upload gets its own web address. Anyone who has this address can open the photo, so please do not upload people, documents or anything private.',
    ],
  },
  {
    id: 'assistant',
    title: 'The AI assistant',
    text: [
      'Your messages to Ask Kerb go to Google Gemini, and Google may use them to improve its services. Please leave out names, addresses and card details.',
      'We do not save the chat. It stays in your browser tab and is gone when you close it.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies',
    text: [
      'We use cookies only to log you in and to keep you logged in. They end seven days after your last visit, or when you log out. We have no cookies for ads or tracking.',
    ],
  },
  {
    id: 'choices',
    title: 'Your choices',
    text: [
      'You can change your name, phone number and photo in your profile at any time.',
      'Write to us when you want a copy of your details or want us to delete your account. We may have to keep records of pickups you paid for.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      text="What we know about you, who can see it and what you can do about it."
      updated="18 December 2026"
      short={short}
      sections={sections}
      otherPage={{ label: 'Terms and Conditions', href: '/terms' }}
    />
  );
}
