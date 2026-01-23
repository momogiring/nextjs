// features/menu/data/menuConfig.ts
import { MenuItem } from '../types/menu';

export const menuConfig: MenuItem[] = [
  {
    id: 'dashboard',
    label: '대시보드',
    path: '/',
    icon: 'LayoutDashboard',
    order: 1,
  },
  {
    id: 'access-control',
    label: '접근 관리',
    icon: 'Shield',
    order: 2,
    children: [
      {
        id: 'access-control-card-users',
        label: '카드 사용자',
        path: '/access-control/card-users',
        icon: 'Users',
        order: 1,
      },
      {
        id: 'access-control-cards',
        label: '카드',
        path: '/access-control/cards',
        icon: 'CreditCard',
        order: 2,
      },
      {
        id: 'access-control-card-formats',
        label: '카드 형식',
        path: '/access-control/card-formats',
        icon: 'FileText',
        order: 3,
      },
      {
        id: 'access-control-access-levels',
        label: '출입 레벨',
        path: '/access-control/access-levels',
        icon: 'Lock',
        order: 4,
      },
      {
        id: 'access-control-areas',
        label: '구역',
        path: '/access-control/areas',
        icon: 'MapPin',
        order: 5,
      },
    ],
  },
  {
    id: 'alarm-control',
    label: '경보 관리',
    icon: 'Bell',
    order: 3,
    children: [
      {
        id: 'alarm-control-settings',
        label: '경보 설정',
        path: '/alarm-control/alarm-setting',
        icon: 'Settings',
        order: 1,
      },
      {
        id: 'alarm-control-priority',
        label: '경보 우선순위',
        path: '/alarm-control/alarm-priority',
        icon: 'ListOrdered',
        order: 2,
      }
    ]
  },
  {
    id: 'monitoring',
    label: '모니터링',
    icon: 'Monitor',
    order: 3,
    children: [
      {
        id: 'monitoring-activity',
        label: '활동 모니터링',
        path: '/monitoring/monitoring-activity',
        icon: 'Monitor',
        order: 1,
      },
      {
        id: 'monitoring-alarm',
        label: '경보 모니터링',
        path: '/monitoring/monitoring-alarm',
        icon: 'Bell',
        order: 2,
      },
    ],
  },
  {
    id: 'device-control',
    label: '장치 관리',
    icon: 'Server',
    order: 4,
    children: [
      {
        id: 'device-control-main-controller',
        label: '주 제어기',
        path: '/device-control/main-controller',
        icon: 'Server',
        order: 1,
      },
      {
        id: 'device-control-sub-controller',
        label: '부 제어기',
        path: '/device-control/sub-controller',
        icon: 'Server',
        order: 2,
      },
      {
        id: 'device-control-reader',
        label: '리더',
        path: '/device-control/reader',
        icon: 'Server',
        order: 3,
      },
      {
        id: 'device-control-input',
        label: '입력',
        path: '/device-control/input',
        icon: 'Server',
        order: 4,
      },
      {
        id: 'device-control-output',
        label: '출력',
        path: '/device-control/output',
        icon: 'Server',
        order: 5,
      },
      {
        id: 'device-control-adam',
        label: 'ADAM',
        path: '/device-control/adam',
        icon: 'Server',
        order: 6,
      },
      {
        id: 'device-control-dgu',
        label: 'DGU',
        path: '/device-control/dgu',
        icon: 'Server',
        order: 7,
      },
      {
        id: 'device-control-zone',
        label: 'ZONE',
        path: '/device-control/zone',
        icon: 'Server',
        order: 8,
      },
      {
        id: 'device-control-vms',
        label: 'VMS',
        path: '/device-control/vms',
        icon: 'Server',
        order: 9,
      },
    ],
  },
  {
    id: 'report',
    label: '리포트',
    path: '/report',
    icon: 'FileBarChart',
    order: 6,
  },
];