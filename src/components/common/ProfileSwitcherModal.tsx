import React from 'react';
import { Check, Plus, UserRound, X } from 'lucide-react';
import type { UserProfile } from '../../types/diary';
import { gradeLabel } from '../../types/diary';

interface ProfileSwitcherModalProps {
  open: boolean;
  profiles: UserProfile[];
  activeProfileId: string | null;
  onSelect: (id: string | null) => void;
  onGoManage: () => void;
  onClose: () => void;
}

export const ProfileSwitcherModal: React.FC<ProfileSwitcherModalProps> = ({
  open,
  profiles,
  activeProfileId,
  onSelect,
  onGoManage,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#35302B]/40 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-t-3xl sm:rounded-3xl bg-[#FFFDF8] border border-[#E6DFD2] p-6 shadow-xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-[#35302B]">프로필 전환</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#7A7167] hover:bg-[#F3EDE1]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-2 max-h-[55vh] overflow-y-auto">
          <button
            type="button"
            onClick={() => {
              onSelect(null);
              onClose();
            }}
            className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left min-h-[56px] ${
              activeProfileId === null
                ? 'border-[#317096] bg-[#E9F3F8]'
                : 'border-[#EAE4D8] bg-[#FAF7F0]/60 hover:bg-[#F3EDE1]'
            }`}
          >
            <div className="flex items-center gap-3">
              <UserRound className="h-5 w-5 text-[#317096] shrink-0" />
              <div>
                <p className="text-sm font-bold text-[#35302B]">프로필 없이 자유롭게 보기</p>
                <p className="text-xs text-[#665E55]">교실 지도용 · 기록 없이 열람</p>
              </div>
            </div>
            {activeProfileId === null && <Check className="h-4 w-4 text-[#317096] shrink-0" />}
          </button>

          {profiles.map((p) => {
            const active = p.id === activeProfileId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onSelect(p.id);
                  onClose();
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left min-h-[56px] ${
                  active
                    ? 'border-[#C5D9B1] bg-[#EEF4E7]'
                    : 'border-[#EAE4D8] bg-[#FAF7F0]/60 hover:bg-[#F3EDE1]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <UserRound className="h-5 w-5 text-[#527A3C] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#35302B] truncate">{p.name}</p>
                    <p className="text-xs text-[#665E55]">{gradeLabel(p.grade)}</p>
                  </div>
                </div>
                {active && <Check className="h-4 w-4 text-[#2C4620] shrink-0" />}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onGoManage();
          }}
          className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#35302B] px-4 py-2.5 text-sm font-semibold text-[#FFFDF8] hover:bg-[#4A433C] transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>프로필 추가 · 관리하기</span>
        </button>
      </div>
    </div>
  );
};
