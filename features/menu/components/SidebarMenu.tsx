// features/menu/components/SidebarMenu.tsx
'use client';

import { useMemo } from 'react';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, ChevronDown } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import { MenuItem } from '../types/menu';
import { filterMenuByPermissions } from '../utils/filterMenus';
import { useGetUserPermissionsQuery } from '../api/menuApi';
import { menuConfig } from '../data/menuConfig';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

interface SidebarMenuProps {
  collapsed?: boolean;
}

export function SidebarMenu({ collapsed = false }: SidebarMenuProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  
  // 서버에서 권한 정보 가져오기
  const { data: permissions, isLoading } = useGetUserPermissionsQuery();
  
  // 권한에 따라 메뉴 필터링
  const filteredMenu = useMemo(() => {
    if (!permissions?.allowedMenus) {
      // 권한 정보가 없으면 빈 배열 반환 (또는 모든 메뉴 숨김)
      return [];
    }
    return filterMenuByPermissions(menuConfig, permissions.allowedMenus);
  }, [permissions]);

  // 로딩 중이거나 메뉴가 없으면 표시하지 않음
  if (isLoading) {
    return (
      <div className="p-4 text-sm text-muted-foreground">
        메뉴 로딩 중...
      </div>
    );
  }

  if (filteredMenu.length === 0) {
    return (
      <div className="p-4 text-sm text-muted-foreground">
        접근 가능한 메뉴가 없습니다.
      </div>
    );
  }

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const isActive = pathname === item.path;
    const Icon = item.icon
      ? (LucideIcons[item.icon as keyof typeof LucideIcons] as React.ComponentType<{ className?: string }>)
      : null;

    if (collapsed) {
      return (
        <div key={item.id} className="flex justify-center py-2">
          {Icon ? (
            <Link
              href={item.path || '#'}
              className={cn(
                'flex items-center justify-center h-10 w-10 rounded-md transition-colors',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'hover:bg-sidebar-accent/50'
              )}
              title={item.label}
            >
              <Icon className="h-5 w-5" />
            </Link>
          ) : (
            <div className="h-10 w-10 rounded bg-sidebar-accent"></div>
          )}
        </div>
      );
    }

    if (hasChildren) {
      return (
        <Collapsible
          key={item.id}
          open={isExpanded}
          onOpenChange={(open) => {
            if (open) {
              setExpandedItems((prev) => [...prev, item.id]);
            } else {
              setExpandedItems((prev) => prev.filter((id) => id !== item.id));
            }
          }}
          className="mb-1"
        >
          <CollapsibleTrigger
            className={cn(
              'w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all duration-200',
              'hover:bg-sidebar-accent/70 active:scale-[0.98]',
              level > 0 && 'pl-6'
            )}
          >
            <div className="flex items-center gap-3 min-w-0">
              {Icon && <Icon className="h-4 w-4 shrink-0" />}
              <span className="truncate">{item.label}</span>
            </div>
            <ChevronRight
              className={cn(
                'h-4 w-4 shrink-0 transition-transform duration-200 text-muted-foreground',
                isExpanded && 'rotate-90'
              )}
            />
          </CollapsibleTrigger>
          <CollapsibleContent className="overflow-hidden data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up">
            <div className="ml-4 mt-1 space-y-0.5 border-l border-sidebar-border/50 pl-4">
              {item.children?.map((child) => renderMenuItem(child, level + 1))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      );
    }

    return (
      <Link
        key={item.id}
        href={item.path || '#'}
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors',
          'hover:bg-sidebar-accent/50',
          isActive && 'bg-sidebar-accent text-sidebar-accent-foreground',
          level > 0 && 'pl-6'
        )}
      >
        {Icon && <Icon className="h-4 w-4" />}
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <div className="space-y-1">
      {filteredMenu
        .sort((a, b) => (a.order || 0) - (b.order || 0))
        .map((item) => renderMenuItem(item))}
    </div>
  );
}