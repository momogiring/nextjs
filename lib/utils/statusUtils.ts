/**
 * 상태 및 알림 관련 유틸리티 함수
 * 출입통제 시스템 전역에서 사용
 */

/**
 * 상태에 따른 색상 클래스 반환
 */
export function getStatusColor(status: string): string {
  switch (status) {
    case 'online':
    case 'entry':
      return 'bg-green-500';
    case 'offline':
    case 'exit':
      return 'bg-red-500';
    case 'maintenance':
    case 'denied':
      return 'bg-yellow-500';
    default:
      return 'bg-gray-500';
  }
}

/**
 * 알림 타입에 따른 색상 클래스 반환
 */
export function getAlertColor(type: 'error' | 'warning' | 'info'): string {
  switch (type) {
    case 'error':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'warning':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'info':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}

/**
 * 상태에 따른 Badge variant 반환
 */
export function getStatusBadgeVariant(status: string): 'default' | 'destructive' | 'secondary' {
  switch (status) {
    case 'online':
    case 'entry':
      return 'default';
    case 'offline':
    case 'exit':
    case 'denied':
      return 'destructive';
    case 'maintenance':
      return 'secondary';
    default:
      return 'default';
  }
}

/**
 * 알림 타입에 따른 Badge variant 반환
 */
export function getAlertBadgeVariant(resolved: boolean): 'default' | 'secondary' {
  return resolved ? 'secondary' : 'default';
}

