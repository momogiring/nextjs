import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { AccessStats } from '../data/mockData';

interface TodayAccessWidgetProps {
  stats: AccessStats;
}

export function TodayAccessWidget({ stats }: TodayAccessWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>오늘 출입</CardTitle>
        <CardDescription>입장 / 퇴장 / 거절</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm">입장</span>
            <span className="font-bold text-green-600">{stats.todayEntries}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">퇴장</span>
            <span className="font-bold text-blue-600">{stats.todayExits}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">거절</span>
            <span className="font-bold text-red-600">{stats.todayDenied}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

