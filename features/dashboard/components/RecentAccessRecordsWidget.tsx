import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { AccessRecord } from '../data/mockData';
import { getStatusColor, getStatusBadgeVariant } from '@/lib/utils/statusUtils';

interface RecentAccessRecordsWidgetProps {
  records: AccessRecord[];
}

export function RecentAccessRecordsWidget({ records }: RecentAccessRecordsWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>최근 출입 기록</CardTitle>
        <CardDescription>실시간 출입 이벤트</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {records.slice(0, 5).map((record) => (
            <div
              key={record.id}
              className="flex items-center justify-between p-3 border rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${getStatusColor(record.status)}`} />
                <div>
                  <div className="font-medium">{record.name}</div>
                  <div className="text-sm text-muted-foreground">{record.location}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">{record.time}</div>
                <Badge variant={getStatusBadgeVariant(record.status)}>
                  {record.status === 'entry'
                    ? '입장'
                    : record.status === 'exit'
                      ? '퇴장'
                      : '거절'}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

