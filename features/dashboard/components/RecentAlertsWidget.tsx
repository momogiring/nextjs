import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Alert, MonitoringStats } from '../data/mockData';

interface RecentAlertsWidgetProps {
  alerts: Alert[];
  stats: MonitoringStats;
}

export function RecentAlertsWidget({ alerts, stats }: RecentAlertsWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>최근 알림</CardTitle>
        <CardDescription>미처리 / 오늘 발생</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm">미처리</span>
            <span className="font-bold text-red-600">
              {alerts.filter((a) => !a.resolved).length}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">오늘 발생</span>
            <span className="font-bold">{stats.recentAlerts}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

