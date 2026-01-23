// features/menu/utils/filterMenus.ts
import { MenuItem } from '../types/menu';

/**
 * 권한에 따라 메뉴를 필터링
 * @param items - 필터링할 메뉴 항목들
 * @param allowedMenus - 허용된 메뉴 ID 배열
 * @returns 필터링된 메뉴 항목들
 */
export function filterMenuByPermissions(
  items: MenuItem[],
  allowedMenus: string[]
): MenuItem[] {
  const filtered = items
    .map((item): MenuItem | null => {
      // 하위 메뉴가 있는 경우 재귀적으로 필터링
      const filteredChildren = item.children
        ? filterMenuByPermissions(item.children, allowedMenus)
        : undefined;

      // 현재 메뉴가 허용된 메뉴 목록에 있는지 확인
      const isAllowed = allowedMenus.includes(item.id);

      // 하위 메뉴가 있고, 현재 메뉴는 허용되지 않았지만 하위 메뉴 중 하나라도 허용된 경우
      const hasAllowedChildren = filteredChildren && filteredChildren.length > 0;

      if (isAllowed || hasAllowedChildren) {
        return {
          ...item,
          children: filteredChildren,
        };
      }

      return null;
    });

  return filtered.filter((item): item is MenuItem => item !== null);
}