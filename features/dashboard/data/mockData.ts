// 출입통제 및 외곽감시 시스템 Mock 데이터

export interface AccessRecord {
  id: string;
  name: string;
  location: string;
  status: 'entry' | 'exit' | 'denied';
  time: string;
  authorized: boolean;
}

export interface Alert {
  id: string;
  type: 'warning' | 'error' | 'info';
  title: string;
  message: string;
  time: string;
  location: string;
  resolved: boolean;
}

export interface EquipmentStatus {
  id: string;
  name: string;
  type: 'camera' | 'door' | 'sensor';
  status: 'online' | 'offline' | 'maintenance';
  location: string;
}

export interface AccessStats {
  currentInside: number;
  todayEntries: number;
  todayExits: number;
  todayDenied: number;
  locationBreakdown: {
    location: string;
    count: number;
  }[];
}

export interface MonitoringStats {
  activeCameras: number;
  totalCameras: number;
  recentAlerts: number;
  resolvedAlerts: number;
}

// 실시간 출입 현황
export const accessStats: AccessStats = {
  currentInside: 127,
  todayEntries: 342,
  todayExits: 215,
  todayDenied: 8,
  locationBreakdown: [
    { location: '정문', count: 45 },
    { location: '후문', count: 32 },
    { location: '지하주차장', count: 28 },
    { location: '비상출입구', count: 22 },
  ],
};

// 외곽감시 현황
export const monitoringStats: MonitoringStats = {
  activeCameras: 18,
  totalCameras: 20,
  recentAlerts: 5,
  resolvedAlerts: 12,
};

// 최근 출입 기록
export const recentAccessRecords: AccessRecord[] = [
  {
    id: '1',
    name: '홍길동',
    location: '정문',
    status: 'entry',
    time: '14:32:15',
    authorized: true,
  },
  {
    id: '2',
    name: '김철수',
    location: '후문',
    status: 'exit',
    time: '14:30:48',
    authorized: true,
  },
  {
    id: '3',
    name: '이영희',
    location: '지하주차장',
    status: 'denied',
    time: '14:28:12',
    authorized: false,
  },
  {
    id: '4',
    name: '박민수',
    location: '정문',
    status: 'entry',
    time: '14:25:33',
    authorized: true,
  },
  {
    id: '5',
    name: '최지영',
    location: '후문',
    status: 'entry',
    time: '14:22:07',
    authorized: true,
  },
  {
    id: '6',
    name: '정대현',
    location: '비상출입구',
    status: 'exit',
    time: '14:20:55',
    authorized: true,
  },
  {
    id: '7',
    name: '한소연',
    location: '정문',
    status: 'entry',
    time: '14:18:41',
    authorized: true,
  },
  {
    id: '8',
    name: '송민준',
    location: '지하주차장',
    status: 'entry',
    time: '14:15:29',
    authorized: true,
  },
];

// 최근 알림/경고
export const recentAlerts: Alert[] = [
  {
    id: '1',
    type: 'error',
    title: '비인가 출입 시도',
    message: '지하주차장 출입구에서 비인가 카드 인식',
    time: '14:28:12',
    location: '지하주차장',
    resolved: false,
  },
  {
    id: '2',
    type: 'warning',
    title: '카메라 이상 감지',
    message: '후문 카메라 #3 응답 지연',
    time: '14:15:22',
    location: '후문',
    resolved: true,
  },
  {
    id: '3',
    type: 'info',
    title: '출입 통계 임계값 초과',
    message: '오늘 출입 인원이 평균보다 15% 높습니다',
    time: '13:45:33',
    location: '전체',
    resolved: true,
  },
  {
    id: '4',
    type: 'error',
    title: '센서 이상 감지',
    message: '정문 센서 #2 오작동',
    time: '13:30:18',
    location: '정문',
    resolved: false,
  },
  {
    id: '5',
    type: 'warning',
    title: '장시간 미출입 감지',
    message: '비상출입구가 30분 이상 닫혀있음',
    time: '13:20:55',
    location: '비상출입구',
    resolved: true,
  },
];

// 장비 상태
export const equipmentStatus: EquipmentStatus[] = [
  {
    id: '1',
    name: '정문 카메라 #1',
    type: 'camera',
    status: 'online',
    location: '정문',
  },
  {
    id: '2',
    name: '정문 카메라 #2',
    type: 'camera',
    status: 'online',
    location: '정문',
  },
  {
    id: '3',
    name: '후문 카메라 #1',
    type: 'camera',
    status: 'online',
    location: '후문',
  },
  {
    id: '4',
    name: '후문 카메라 #3',
    type: 'camera',
    status: 'offline',
    location: '후문',
  },
  {
    id: '5',
    name: '지하주차장 카메라',
    type: 'camera',
    status: 'online',
    location: '지하주차장',
  },
  {
    id: '6',
    name: '정문 출입통제',
    type: 'door',
    status: 'online',
    location: '정문',
  },
  {
    id: '7',
    name: '후문 출입통제',
    type: 'door',
    status: 'online',
    location: '후문',
  },
  {
    id: '8',
    name: '정문 센서 #2',
    type: 'sensor',
    status: 'offline',
    location: '정문',
  },
  {
    id: '9',
    name: '비상출입구 센서',
    type: 'sensor',
    status: 'maintenance',
    location: '비상출입구',
  },
];

// 시간대별 출입 통계 (24시간)
export const hourlyAccessStats = [
  { hour: '00', entries: 5, exits: 3 },
  { hour: '01', entries: 2, exits: 1 },
  { hour: '02', entries: 1, exits: 0 },
  { hour: '03', entries: 0, exits: 0 },
  { hour: '04', entries: 3, exits: 2 },
  { hour: '05', entries: 8, exits: 5 },
  { hour: '06', entries: 15, exits: 8 },
  { hour: '07', entries: 28, exits: 12 },
  { hour: '08', entries: 45, exits: 18 },
  { hour: '09', entries: 38, exits: 22 },
  { hour: '10', entries: 32, exits: 28 },
  { hour: '11', entries: 29, exits: 25 },
  { hour: '12', entries: 35, exits: 30 },
  { hour: '13', entries: 28, exits: 32 },
  { hour: '14', entries: 25, exits: 28 },
  { hour: '15', entries: 22, exits: 24 },
  { hour: '16', entries: 30, exits: 35 },
  { hour: '17', entries: 42, exits: 38 },
  { hour: '18', entries: 38, exits: 45 },
  { hour: '19', entries: 25, exits: 32 },
  { hour: '20', entries: 18, exits: 22 },
  { hour: '21', entries: 12, exits: 15 },
  { hour: '22', entries: 8, exits: 10 },
  { hour: '23', entries: 5, exits: 6 },
];

