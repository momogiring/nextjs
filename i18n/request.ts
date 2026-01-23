import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

// 지원하는 언어 목록
export const locales = ['ko', 'en'] as const;
export type Locale = (typeof locales)[number];

export default getRequestConfig(async ({ locale }) => {
  // locale이 없으면 기본값 사용 (middleware가 처리하므로 여기서는 기본값만 설정)
  // 실제로는 middleware에서 이미 locale을 설정했으므로 여기서는 검증만 수행
  if (!locale) {
    // locale이 없으면 기본 언어 사용
    locale = 'ko';
  }

  // 타입 체크
  const validLocale = locale as Locale;
  if (!locales.includes(validLocale)) {
    // 지원하지 않는 언어면 기본 언어 사용
    return {
      locale: 'ko',
      messages: (await import(`../messages/ko.json`)).default
    };
  }

  return {
    locale: validLocale,
    messages: (await import(`../messages/${validLocale}.json`)).default
  };
});