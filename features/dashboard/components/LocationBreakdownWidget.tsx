import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { AccessStats } from '../data/mockData';

interface LocationBreakdownWidgetProps {
  stats: AccessStats;
}

export function LocationBreakdownWidget({ stats }: LocationBreakdownWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>위치별 출입 현황</CardTitle>
        <CardDescription>현재 위치별 체류 인원</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {stats.locationBreakdown.map((location, index) => (
            <div key={index}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium">{location.location}</span>
                <span className="text-lg font-bold">{location.count}명</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full"
                  style={{
                    width: `${(location.count / stats.currentInside) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

