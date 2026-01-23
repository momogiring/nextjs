import createMiddleware from 'next-intl/middleware';
import { locales } from './i18n/request';

export default createMiddleware({
  // 지원하는 언어
  locales,
  
  // 기본 언어
  defaultLocale: 'ko',
  
  // URL에 언어 코드가 없을 때 리다이렉트
  localePrefix: 'always'
});

export const config = {
  // 모든 경로에 적용 (제외할 경로는 matcher로 설정)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};