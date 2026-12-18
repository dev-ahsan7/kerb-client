'use client';
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { FormError } from '@/components/auth/form-error';
import { PageHeader } from '@/components/dashboard/page-header';
import { CategoryStep } from '@/components/pickup/category-step';
import { DetailsStep } from '@/components/pickup/details-step';
import { PickupSummary } from '@/components/pickup/pickup-summary';
import { RequestSent } from '@/components/pickup/request-sent';
import { ReviewStep } from '@/components/pickup/review-step';
import { WeightStep } from '@/components/pickup/weight-step';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { formatWeight } from '@/lib/format';
import { getFee, getTotal, isWeight, maxWeight } from '@/lib/pickup';
import { sendWithToken } from '@/lib/send-with-token';
import type { Area, Category, CollectionRequest, PickupDetails, PickupItem } from '@/lib/types';
import { isPhone } from '@/lib/validate';

const steps = [
  { name: 'Waste', title: 'What should we collect?', text: 'Choose everything you have.' },
  {
    name: 'Weight',
    title: 'About how much is it?',
    text: 'A guess is fine. The operator weighs it at your door.',
  },
  {
    name: 'Pickup',
    title: 'Where and when?',
    text: 'We can come from tomorrow, up to four weeks ahead.',
  },
  {
    name: 'Review',
    title: 'Is everything right?',
    text: 'You can cancel for free until we collect your waste.',
  },
];

type RequestFormProps = {
  categories: Category[];
  areas: Area[];
  phone: string;
  startCategory?: string;
  startArea?: string;
};

const newItem = (categoryId: string): PickupItem => ({
  categoryId,
  weight: '',
  description: '',
  image: '',
});

function Form(props: RequestFormProps & { onRestart: () => void }) {
  const { categories, areas, phone, startCategory, startArea, onRestart } = props;
  const router = useRouter();
  const topRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [items, setItems] = useState<PickupItem[]>(
    categories
      .filter((category) => category._id === startCategory)
      .map((category) => newItem(category._id)),
  );
  const [details, setDetails] = useState<PickupDetails>({
    phone,
    address: '',
    areaId: areas.find((option) => option._id === startArea)?._id ?? '',
    preferredDate: '',
    timeSlot: '',
    instructions: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState<CollectionRequest>();

  const area = areas.find((option) => option._id === details.areaId);
  const sum = items.reduce((fees, item) => {
    const category = categories.find((option) => option._id === item.categoryId)!;
    return fees + getFee(item, category);
  }, 0);
  const total = getTotal(sum);

  // After a step change go back to the top and read the new heading
  const place = sent ? 'sent' : step;
  const lastPlace = useRef<string | number>(0);
  useEffect(() => {
    if (lastPlace.current === place) return;
    lastPlace.current = place;
    topRef.current?.scrollIntoView();
    topRef.current
      ?.querySelector<HTMLElement>('[tabindex="-1"]')
      ?.focus({ preventScroll: true });
  }, [place]);

  const goTo = (newStep: number) => {
    setErrors({});
    setFormError('');
    setStep(newStep);
  };

  const toggleCategory = (id: string) => {
    setErrors({});
    setItems(
      items.some((item) => item.categoryId === id)
        ? items.filter((item) => item.categoryId !== id)
        : [...items, newItem(id)],
    );
  };

  // Uses the newest list, because a photo can finish uploading later
  const updateItem = (id: string, change: Partial<PickupItem>) => {
    if (change.weight) setErrors({ ...errors, [id]: '' });
    setItems((list) =>
      list.map((item) => (item.categoryId === id ? { ...item, ...change } : item)),
    );
  };

  const updateDetails = (change: Partial<PickupDetails>) => {
    setDetails({ ...details, ...change });
    setErrors({ ...errors, [Object.keys(change)[0]]: '' });
  };

  const checkStep = () => {
    const newErrors: Record<string, string> = {};
    if (step === 0 && items.length === 0) {
      newErrors.items = 'Please choose at least one waste type.';
    }
    if (step === 1) {
      items.forEach((item) => {
        if (!isWeight(item.weight)) {
          newErrors[item.categoryId] = `Please enter a weight up to ${formatWeight(maxWeight)}.`;
        }
      });
    }
    if (step === 2) {
      if (!details.address.trim()) newErrors.address = 'Please enter your pickup address.';
      if (!details.areaId) newErrors.areaId = 'Please choose your area.';
      if (!isPhone(details.phone.trim())) newErrors.phone = 'Please enter a valid phone number.';
      if (!details.preferredDate) newErrors.preferredDate = 'Please choose a day.';
      if (!details.timeSlot) newErrors.timeSlot = 'Please choose a time.';
    }

    // Show the messages, then go to the first field that needs a change
    flushSync(() => setErrors(newErrors));
    topRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"]:enabled')
      ?.focus();
    return Object.keys(newErrors).length === 0;
  };

  const sendRequest = async () => {
    // Turns the button off right away, so two fast clicks send one request
    flushSync(() => setIsSending(true));
    setFormError('');
    try {
      const request = await sendWithToken('POST', '/requests', {
        ...details,
        items: items.map((item) => ({
          categoryId: item.categoryId,
          estimatedWeight: Number(item.weight),
          description: item.description,
          image: item.image,
        })),
      });
      setSent(request);
      // The overview needs the new numbers
      router.refresh();
    } catch (error) {
      setFormError((error as Error).message);
    }
    setIsSending(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step === 3) sendRequest();
    else if (checkStep()) setStep(step + 1);
  };

  if (sent) {
    return (
      <div ref={topRef} className="scroll-mt-22">
        <RequestSent request={sent} categories={categories} items={items} onRestart={onRestart} />
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <PageHeader title="Request a pickup" />
      <div ref={topRef} className="grid scroll-mt-22 items-start gap-4 xl:grid-cols-[1fr_20rem]">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="min-w-0 rounded-[2rem] bg-card p-5 sm:p-8"
        >
          <ol className="grid grid-cols-4 gap-2">
            {steps.map(({ name }, index) => (
              <li key={name} aria-current={index === step ? 'step' : undefined}>
                <button
                  type="button"
                  disabled={index >= step || isSending}
                  onClick={() => goTo(index)}
                  className="w-full rounded-lg text-left text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="block h-1.5 overflow-hidden rounded-full bg-muted">
                    <span
                      className={`block h-full origin-left rounded-full bg-primary transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        index <= step ? '' : 'scale-x-0'
                      }`}
                    />
                  </span>
                  <span
                    className={`mt-2.5 block ${index === step ? 'font-medium' : 'text-muted-foreground'}`}
                  >
                    {name}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            <h2 tabIndex={-1} className="text-3xl outline-none">
              {steps[step].title}
            </h2>
            <p className="mt-2 text-muted-foreground">{steps[step].text}</p>
            <div className="mt-7">
              {step === 0 && (
                <CategoryStep
                  categories={categories}
                  items={items}
                  error={errors.items}
                  onToggle={toggleCategory}
                />
              )}
              {step === 1 && (
                <WeightStep
                  categories={categories}
                  items={items}
                  errors={errors}
                  onUpdate={updateItem}
                />
              )}
              {step === 2 && (
                <DetailsStep
                  areas={areas}
                  details={details}
                  errors={errors}
                  onUpdate={updateDetails}
                />
              )}
              {step === 3 && area && (
                <ReviewStep
                  categories={categories}
                  area={area}
                  items={items}
                  details={details}
                  total={total}
                  onEdit={goTo}
                />
              )}
            </div>
          </motion.div>

          {formError && (
            <div className="mt-6">
              <FormError message={formError} />
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-3 border-t pt-6">
            {step > 0 && (
              <Button
                size="lg"
                variant="outline"
                className="max-[22rem]:px-4"
                onClick={() => goTo(step - 1)}
                disabled={isSending}
              >
                <ArrowLeft aria-hidden />
                Back
              </Button>
            )}
            <Button
              type="submit"
              size="lg"
              className="ml-auto max-[22rem]:px-4"
              disabled={isSending}
              // A double click on Continue must not send the request
              onClick={(e) => e.detail > 1 && e.preventDefault()}
            >
              {isSending && <Spinner />}
              {step < 3 ? 'Continue' : isSending ? 'Sending...' : 'Send request'}
              {step < 3 && (
                <ArrowRight
                  className="transition-transform duration-300 group-hover/button:translate-x-1"
                  aria-hidden
                />
              )}
            </Button>
          </div>
        </form>

        <PickupSummary
          categories={categories}
          area={area}
          items={items}
          details={details}
          total={total}
          isReady={step === 3}
        />
      </div>
    </MotionConfig>
  );
}

// A new key gives an empty form. Next.js keeps this page in the background,
// so it also starts again when the user leaves.
export function RequestForm(props: RequestFormProps) {
  const [formKey, setFormKey] = useState(0);
  const restart = () => setFormKey((key) => key + 1);

  useEffect(() => {
    return () => setFormKey((key) => key + 1);
  }, [props.startCategory, props.startArea]);

  return <Form key={formKey} {...props} onRestart={restart} />;
}
