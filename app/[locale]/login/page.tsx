'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/lib/hooks/redux';
import { useLocale, useTranslations } from 'next-intl';
import LoginForm from '@/features/auth/components/LoginForm';

export default function LoginPage() {
  const router = useRouter();
  const locale = useLocale();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const t = useTranslations('auth');

  useEffect(() => {
    if (isAuthenticated) {
      router.push(`/${locale}`);
    }
  }, [isAuthenticated, router, locale]);

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-card p-8 shadow-md border border-border">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-foreground">
            {t('title')}
          </h2>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}