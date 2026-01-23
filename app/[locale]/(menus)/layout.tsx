'use client';

import { ReactNode, useState } from 'react';
import { Button } from '@/components/ui/button';
import { PanelLeftClose, PanelLeftOpen, ChevronUp, ChevronDown } from 'lucide-react';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { SidebarMenu } from '@/features/menu/components/SidebarMenu';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export default function MenusLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [topbarCollapsed, setTopbarCollapsed] = useState(false);

  return (
    <div className="flex h-screen">
      {/* 사이드바 - 좌측, 전체 높이 */}
      <aside
        className={`h-full bg-sidebar border-r border-sidebar-border text-sidebar-foreground flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        {/* 이미지 영역 - 최상단 */}
        <div className="h-16 bg-blue-500 flex items-center justify-center relative shrink-0">
          {!sidebarCollapsed && <div className="text-white font-bold">로고</div>}
          {/* 사이드바 접기/펼치기 버튼 - 항상 보임 */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 h-8 w-8"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* 메뉴 트리 영역 */}
        <div className="flex-1 overflow-auto p-2">
          <SidebarMenu collapsed={sidebarCollapsed} />
        </div>
      </aside>

      {/* 우측 영역 - 세로 레이아웃 */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* 탑바 - 상단, 남은 너비 전체 */}
        <header 
          className={`bg-card border-b border-border shrink-0 transition-all duration-300 ${
            topbarCollapsed ? 'h-8' : 'h-16'
          }`}
        >
          <div className="flex items-center justify-between px-4 h-full">
            {!topbarCollapsed && (
              <div className="flex items-center gap-4">
                <h1 className="text-lg font-semibold">제목</h1>
              </div>
            )}
            <div className="flex items-center gap-2 ml-auto">
              <LanguageSwitcher />
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTopbarCollapsed(!topbarCollapsed)}
              >
                {topbarCollapsed ? (
                  <ChevronDown className="h-5 w-5" />
                ) : (
                  <ChevronUp className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </header>

        {/* 컨텐츠 - 나머지 공간 */}
        <main className="flex-1 overflow-auto bg-background p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
