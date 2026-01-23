import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Alert } from '../data/mockData';
import { getAlertColor, getAlertBadgeVariant } from '@/lib/utils/statusUtils';

interface RecentAlertsListWidgetProps {
  alerts: Alert[];
}

export function RecentAlertsListWidget({ alerts }: RecentAlertsListWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>최근 알림/경고</CardTitle>
        <CardDescription>시스템 알림 및 경고</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {alerts.slice(0, 5).map((alert) => (
            <div key={alert.id} className={`p-3 border rounded-lg ${getAlertColor(alert.type)}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-medium">{alert.title}</div>
                  <div className="text-sm mt-1">{alert.message}</div>
                  <div className="text-xs mt-1 opacity-75">{alert.location}</div>
                </div>
                <div className="text-right ml-4">
                  <div className="text-xs">{alert.time}</div>
                  <Badge variant={getAlertBadgeVariant(alert.resolved)} className="mt-1">
                    {alert.resolved ? '처리완료' : '미처리'}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

