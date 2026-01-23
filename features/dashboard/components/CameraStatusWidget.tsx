import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { MonitoringStats } from '../data/mockData';

interface CameraStatusWidgetProps {
  stats: MonitoringStats;
}

export function CameraStatusWidget({ stats }: CameraStatusWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>감시 카메라</CardTitle>
        <CardDescription>정상 작동 / 전체</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold">
          {stats.activeCameras}/{stats.totalCameras}
        </div>
        <p className="text-sm text-muted-foreground mt-2">카메라 정상 작동</p>
      </CardContent>
    </Card>
  );
}

