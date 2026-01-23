import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { EquipmentStatus } from '../data/mockData';
import { getStatusColor, getStatusBadgeVariant } from '@/lib/utils/statusUtils';

interface EquipmentStatusWidgetProps {
  equipment: EquipmentStatus[];
}

export function EquipmentStatusWidget({ equipment }: EquipmentStatusWidgetProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>장비 상태</CardTitle>
        <CardDescription>카메라, 출입통제, 센서 상태</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {equipment.slice(0, 6).map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 border rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${getStatusColor(item.status)}`} />
                <div>
                  <div className="font-medium text-sm">{item.name}</div>
                  <div className="text-xs text-muted-foreground">{item.location}</div>
                </div>
              </div>
              <Badge variant={getStatusBadgeVariant(item.status)}>
                {item.status === 'online'
                  ? '정상'
                  : item.status === 'offline'
                    ? '오프라인'
                    : '점검중'}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

