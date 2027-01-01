import React from 'react';
import { ChevronDown, UserRound } from 'lucide-react';
import type { UserProfile } from '../../types/diary';
import { shortGradeLabel } from '../../types/diary';

interface AppHeaderProps {
  activeProfile: UserProfile | null;
  onGoHome: () => void;
  onOpenProfileSwitcher: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  activeProfile,
  onGoHome,
  onOpenProfileSwitcher,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E6DFD2]/90 bg-[#FAF7F0]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527A3C] rounded-lg pr-2 shrink-0"
        >
          <img
            src="/icon.svg"
            alt=""
            className="h-8 w-8 rounded-lg border border-[#E6DFD2] bg-[#FFFDF8] shrink-0"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#35302B] whitespace-nowrap shrink-0">
            일기 놀이터
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenProfileSwitcher}
          aria-label="사용자 프로필 선택 및 전환"
          className="flex min-h-[40px] max-w-[190px] sm:max-w-[260px] items-center gap-1.5 rounded-xl border border-[#DFD7C8] bg-[#FFFDF8] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#35302B] hover:bg-[#F3EDE1] transition-colors shrink-0"
        >
          <UserRound className="h-4 w-4 text-[#665E55] shrink-0" />
          {activeProfile ? (
            <span className="truncate whitespace-nowrap">
              {activeProfile.name}
              <span className="text-[#8A8177] font-normal"> · {shortGradeLabel(activeProfile.grade)}</span>
            </span>
          ) : (
            <span className="truncate whitespace-nowrap text-[#665E55]">프로필 없이 보기</span>
          )}
          <ChevronDown className="h-3.5 w-3.5 text-[#8A8177] shrink-0" />
        </button>
      </div>
    </header>
  );
};
