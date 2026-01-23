export interface MenuItem {
    id: string; // 메뉴 고유 ID (서버 권한 체크용)
    label: string;
    path?: string;
    icon?: string;
    children?: MenuItem[];
    order?: number;
  }