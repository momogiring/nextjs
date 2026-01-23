import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { AccessStats } from '../data/mockData';

interface CurrentInsideWidgetProps {
  stats: AccessStats;
}

export function CurrentInsideWidget({ stats }: CurrentInsideWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>현재 내부 인원</CardTitle>
        <CardDescription>실시간 내부 체류 인원</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold">{stats.currentInside}</div>
        <p className="text-sm text-muted-foreground mt-2">명</p>
      </CardContent>
    </Card>
  );
}

