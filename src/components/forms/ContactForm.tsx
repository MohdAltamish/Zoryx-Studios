'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ALLOWED_SERVICES, contactSchema } from '@/lib/validation';
import { trackEvent } from '@/lib/analytics';
import { serviceOptions } from '@/content/services';
import { contactCopy } from '@/content/contact';
import { features, siteContent } from '@/content/site';
import { cn } from '@/lib/utils';
import { Field, fieldControlClass } from './Field';
import { Button } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';
import { Body } from '@/components/ui/Body';
import { Placeholder } from '@/components/ui/Placeholder';
import { AlertIcon, ChevronDownIcon } from '@/components/ui/Icons';

interface ContactFormProps {
  initialService?: string;
  initialSent?: boolean;
  initialError?: string;
}

type FieldErrors = Partial<Record<'name' | 'email' | 'business' | 'service' | 'message', string>>;

function normalizeService(value?: string): (typeof ALLOWED_SERVICES)[number] {
  if (value && (ALLOWED_SERVICES as readonly string[]).includes(value)) {
    return value as (typeof ALLOWED_SERVICES)[number];
  }
  return 'unsure';
}

export function ContactForm({
  initialService,
  initialSent = false,
  initialError,
}: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [business, setBusiness] = useState('');
  const [service, setService] = useState<(typeof ALLOWED_SERVICES)[number]>(() =>
    normalizeService(initialService),
  );
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [renderTs, setRenderTs] = useState<number>(0);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitAlert, setSubmitAlert] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(initialSent);
  const [serverError, setServerError] = useState<string | null>(() => {
    if (!initialError) return null;
    if (initialError === 'validation') {
      return 'Please check your name, email, and project message (at least 10 characters).';
    }
    if (initialError === 'rate') {
      return 'Too many requests. Please wait a few minutes and try again.';
    }
    if (initialError === 'timing') {
      return 'Please take a moment to review your message and try again.';
    }
    return contactCopy.form.genericError;
  });

  const successRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const startedRef = useRef(false);

  const handleFormStart = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent('form_start');
    }
  };

  useEffect(() => {
    setRenderTs(Date.now());
  }, []);

  useEffect(() => {
    if (initialService) {
      setService(normalizeService(initialService));
    }
  }, [initialService]);

  useEffect(() => {
    if (submitted) {
      successRef.current?.focus();
    }
  }, [submitted]);

  const validateSingleField = (fieldName: keyof FieldErrors, value: string): string | undefined => {
    const partial = {
      name: fieldName === 'name' ? value : name || 'Valid Name',
      email: fieldName === 'email' ? value : email || 'valid@valid.com',
      business: fieldName === 'business' ? value : business,
      service,
      message: fieldName === 'message' ? value : message || 'Valid message with enough length',
      website: '',
      ts: 0,
    };
    const result = contactSchema.safeParse(partial);
    if (result.success) return undefined;
    const issue = result.error.issues.find((i) => i.path[0] === fieldName);
    return issue?.message;
  };

  const handleBlur = (fieldName: keyof FieldErrors, value: string) => {
    const err = validateSingleField(fieldName, value);
    setErrors((prev) => ({ ...prev, [fieldName]: err }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    setSubmitAlert(true);

    const payload = {
      name,
      email,
      business,
      service,
      budget,
      message,
      website,
      ts: renderTs,
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      trackEvent('form_submit_error', { reason: 'validation' });

      const firstKey = (['name', 'email', 'business', 'service', 'message'] as const).find(
        (k) => nextErrors[k],
      );
      if (firstKey) {
        const target = formRef.current?.querySelector<HTMLElement>(`#contact-${firstKey}`);
        target?.focus();
      }
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      const json = (await res.json()) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: FieldErrors;
      };

      if (!res.ok || !json.ok) {
        if (json.fieldErrors) {
          setErrors(json.fieldErrors);
        }
        trackEvent('form_submit_error', { reason: `http_${res.status}` });
        setServerError(json.message ?? contactCopy.form.genericError);
        return;
      }

      trackEvent('form_submit_success', { service: parsed.data.service });
      setSubmitted(true);
    } catch {
      trackEvent('form_submit_error', { reason: 'network' });
      setServerError(contactCopy.form.genericError);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col gap-gutter-md py-gutter-md">
        <Heading as="h2" size="headline-md" tone="light" className="focus:outline-none">
          <span ref={successRef} tabIndex={-1} className="inline-block">
            {contactCopy.form.successHeading}
          </span>
        </Heading>
        <Body size="body-lg" tone="grey" emphasis="secondary">
          {siteContent.contact.responseTime ? (
            `${contactCopy.form.successPrefix} ${siteContent.contact.responseTime}.`
          ) : (
            <>
              We will reply shortly. <Placeholder tone="grey">response time</Placeholder>
            </>
          )}
        </Body>
        <div className="pt-gutter-sm">
          <Button
            variant="secondary-light"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setEmail('');
              setBusiness('');
              setMessage('');
              setErrors({});
              setSubmitAlert(false);
              setRenderTs(Date.now());
            }}
          >
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      method="POST"
      action="/api/contact"
      onSubmit={handleSubmit}
      onFocusCapture={handleFormStart}
      noValidate
      className="flex flex-col gap-gutter-lg"
    >
      {serverError ? (
        <div
          role="alert"
          className="rounded border border-accent-on-light bg-light-surface p-gutter-md flex items-start gap-gutter-sm text-accent-on-light"
        >
          <AlertIcon className="text-title-md mt-0.5 shrink-0" />
          <div className="flex flex-col gap-gutter-xs font-body text-body-md">
            <span>{serverError}</span>
            {siteContent.contact.email ? (
              <a href={`mailto:${siteContent.contact.email}`} className="underline">
                {siteContent.contact.email}
              </a>
            ) : (
              <Placeholder tone="light">email</Placeholder>
            )}
          </div>
        </div>
      ) : null}

      {/* Hidden timing + honeypot fields */}
      <input type="hidden" name="ts" value={renderTs} />
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <Field
        id="contact-name"
        label={contactCopy.form.nameLabel}
        error={errors.name}
        showAlertRole={submitAlert}
      >
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => handleBlur('name', name)}
          aria-invalid={Boolean(errors.name) || undefined}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          className={cn(fieldControlClass(Boolean(errors.name)), 'h-12')}
        />
      </Field>

      <Field
        id="contact-email"
        label={contactCopy.form.emailLabel}
        error={errors.email}
        showAlertRole={submitAlert}
      >
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => handleBlur('email', email)}
          aria-invalid={Boolean(errors.email) || undefined}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          className={cn(fieldControlClass(Boolean(errors.email)), 'h-12')}
        />
      </Field>

      <Field
        id="contact-business"
        label={contactCopy.form.businessLabel}
        optional
        optionalLabel={contactCopy.form.optionalMarker}
        error={errors.business}
      >
        <input
          id="contact-business"
          name="business"
          type="text"
          autoComplete="organization"
          value={business}
          onChange={(e) => setBusiness(e.target.value)}
          className={cn(fieldControlClass(Boolean(errors.business)), 'h-12')}
        />
      </Field>

      <Field id="contact-service" label={contactCopy.form.serviceLabel}>
        <div className="relative">
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(normalizeService(e.target.value))}
            className={cn(fieldControlClass(false), 'h-12 appearance-none pr-10')}
          >
            {serviceOptions.map((opt) => (
              <option key={opt.slug} value={opt.slug}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDownIcon className="pointer-events-none absolute right-gutter-md top-1/2 -translate-y-1/2 text-title-md text-light-muted" />
        </div>
      </Field>

      {features.budgetField ? (
        <Field
          id="contact-budget"
          label={contactCopy.form.budgetLabel}
          optional
          optionalLabel={contactCopy.form.optionalMarker}
        >
          <input
            id="contact-budget"
            name="budget"
            type="text"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={cn(fieldControlClass(false), 'h-12')}
          />
        </Field>
      ) : null}

      <Field
        id="contact-message"
        label={contactCopy.form.messageLabel}
        error={errors.message}
        showAlertRole={submitAlert}
      >
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onBlur={() => handleBlur('message', message)}
          aria-invalid={Boolean(errors.message) || undefined}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={cn(
            fieldControlClass(Boolean(errors.message)),
            'min-h-[140px] py-gutter-sm resize-y',
          )}
        />
      </Field>

      <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
        <Button type="submit" variant="primary" fullWidth loading={submitting}>
          {contactCopy.form.submitLabel}
        </Button>
        <p className="font-label text-label-sm text-light-muted-strong">
          {contactCopy.form.consentText}{' '}
          <Link href="/privacy" className="underline text-light-primary hover:text-accent-on-light">
            {contactCopy.form.consentLinkLabel}
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
