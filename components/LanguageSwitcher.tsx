'use client';

import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';

export function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  // pathname에서 현재 locale 추출
  // pathname은 /ko/... 또는 /en/... 형태
  const currentLocale = pathname.split('/')[1] || 'ko';
  const isValidLocale = currentLocale === 'ko' || currentLocale === 'en';
  const locale = isValidLocale ? currentLocale : 'ko';

  const switchLocale = (newLocale: string) => {
    // 현재 경로에서 언어 코드만 변경
    // pathname은 /ko/... 또는 /en/... 형태
    const newPathname = pathname.replace(`/${locale}`, `/${newLocale}`);
    // replace를 사용하여 히스토리에 추가하지 않고 현재 페이지를 교체
    router.replace(newPathname);
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        variant={locale === 'ko' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => switchLocale('ko')}
      >
        한국어
      </Button>
      <Button
        variant={locale === 'en' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => switchLocale('en')}
      >
        English
      </Button>
    </div>
  );
}