'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/lib/hooks/redux';
import {
  accessStats,
  monitoringStats,
  recentAccessRecords,
  recentAlerts,
  equipmentStatus,
} from '@/features/dashboard/data/mockData';
import { CurrentInsideWidget } from '@/features/dashboard/components/CurrentInsideWidget';
import { TodayAccessWidget } from '@/features/dashboard/components/TodayAccessWidget';
import { CameraStatusWidget } from '@/features/dashboard/components/CameraStatusWidget';
import { RecentAlertsWidget } from '@/features/dashboard/components/RecentAlertsWidget';
import { RecentAccessRecordsWidget } from '@/features/dashboard/components/RecentAccessRecordsWidget';
import { RecentAlertsListWidget } from '@/features/dashboard/components/RecentAlertsListWidget';
import { LocationBreakdownWidget } from '@/features/dashboard/components/LocationBreakdownWidget';
import { EquipmentStatusWidget } from '@/features/dashboard/components/EquipmentStatusWidget';
import { useLocale } from 'next-intl';

export default function DashboardPage() {
  const router = useRouter();
  const locale = useLocale();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    // 인증 상태가 false로 변경될 때만 로그인 페이지로 리다이렉트
    // 언어 전환 시에는 실행되지 않도록 함
    if (!isAuthenticated) {
      router.push(`/${locale}/login`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]); // router와 locale을 dependency에서 제거

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* 페이지 제목 */}
      <div>
        <h1 className="text-3xl font-bold">출입통제 및 외곽감시 모니터링</h1>
        <p className="text-muted-foreground">실시간 현황 및 최근 활동</p>
      </div>

      {/* 실시간 현황 카드들 */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <CurrentInsideWidget stats={accessStats} />
        <TodayAccessWidget stats={accessStats} />
        <CameraStatusWidget stats={monitoringStats} />
        <RecentAlertsWidget alerts={recentAlerts} stats={monitoringStats} />
      </div>

      {/* 최근 출입 기록 및 알림 */}
      <div className="grid gap-6 md:grid-cols-2">
        <RecentAccessRecordsWidget records={recentAccessRecords} />
        <RecentAlertsListWidget alerts={recentAlerts} />
      </div>

      {/* 위치별 출입 현황 및 장비 상태 */}
      <div className="grid gap-6 md:grid-cols-2">
        <LocationBreakdownWidget stats={accessStats} />
        <EquipmentStatusWidget equipment={equipmentStatus} />
      </div>
    </div>
  );
}
