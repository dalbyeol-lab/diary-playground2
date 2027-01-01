import React from 'react';
import { BookMarked, CalendarDays, Home, Lightbulb, Settings } from 'lucide-react';
import type { NavTab } from '../../types/diary';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: '홈', icon: Home },
  { id: 'topics', label: '글감', icon: Lightbulb },
  { id: 'calendar', label: '달력', icon: CalendarDays },
  { id: 'collection', label: '도감', icon: BookMarked },
  { id: 'settings', label: '설정', icon: Settings },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="주요 메뉴"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#E6DFD2] bg-[#FFFDF8]/95 backdrop-blur-md pb-safe"
    >
      <div className="mx-auto grid h-16 max-w-2xl grid-cols-5 items-center px-1 sm:px-4">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527A3C] ${
                isActive ? 'text-[#2C4620]' : 'text-[#7A7167] hover:text-[#35302B]'
              }`}
            >
              <span
                className={`flex h-7 w-11 items-center justify-center rounded-xl transition-colors ${
                  isActive ? 'bg-[#E1ECD5]' : 'bg-transparent'
                }`}
              >
                <Icon className="h-[20px] w-[20px] shrink-0" />
              </span>
              <span
                className={`text-[11px] leading-none whitespace-nowrap ${
                  isActive ? 'font-bold text-[#2C4620]' : 'font-medium'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
