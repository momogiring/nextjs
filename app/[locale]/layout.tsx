import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n/request';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  // 지원하지 않는 언어면 404
  if (!locales.includes(locale as any)) {
    notFound();
  }

  // 번역 메시지 가져오기
  // getMessages()는 서버 컴포넌트의 요청 컨텍스트에서 locale을 자동으로 감지
  // 하지만 때로는 명시적으로 전달하는 것이 더 안전할 수 있음
  let messages;
  try {
    messages = await getMessages();
  } catch (error) {
    // getMessages 실패 시 fallback
    console.error('Failed to get messages:', error);
    messages = {};
  }

  // 루트 레이아웃에 <html>과 <body>가 이미 있으므로
  // 여기서는 fragment만 사용하고 실제 레이아웃 로직만 처리
  // ReduxProvider는 루트 레이아웃으로 이동 (언어 전환 시 상태 유지를 위해)
  return (
    <>
      <NextIntlClientProvider messages={messages}>
        {children}
      </NextIntlClientProvider>
    </>
  );
}