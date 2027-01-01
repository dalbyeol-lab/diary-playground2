import React, { useMemo } from 'react';
import { PartyPopper } from 'lucide-react';
import { AREA_LIST, DIARY_TYPE_MAP } from '../../data/diaryMeta';
import type { DiaryRecord, DiaryTypeId, UserProfile } from '../../types/diary';
import { AreaIcon, DiaryTypeIcon } from '../icons/DiaryIcons';

interface CollectionViewProps {
  activeProfile: UserProfile | null;
  profileRecords: DiaryRecord[];
  onOpenDiaryType: (id: DiaryTypeId) => void;
  onGoSettings: () => void;
}

export const CollectionView: React.FC<CollectionViewProps> = ({
  activeProfile,
  profileRecords,
  onOpenDiaryType,
  onGoSettings,
}) => {
  const countsByType = useMemo(() => {
    const map: Record<string, number> = {};
    for (const r of profileRecords) {
      map[r.diaryTypeId] = (map[r.diaryTypeId] ?? 0) + 1;
    }
    return map;
  }, [profileRecords]);

  const totalCount = profileRecords.length;
  const exploredCount = Object.keys(countsByType).filter((k) => countsByType[k] > 0).length;
  const allCompleted = exploredCount === 14;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35302B]">
            열네 빛깔 일기 도감
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#665E55]">
            처음 써 보는 일기일수록 카드에 색깔이 피어나요. 아직 쓰지 않은 일기도 언제든 눌러 살펴볼 수 있어요.
          </p>
        </div>

        {activeProfile && (
          <div className="flex items-center gap-4 text-sm text-[#544C44] tabular-nums shrink-0">
            <span>
              전체 <strong className="text-[#35302B] text-base">{totalCount}편</strong>
            </span>
            <span aria-hidden="true" className="text-[#D0C8BA]">·</span>
            <span>
              경험한 갈래 <strong className="text-[#35302B] text-base">{exploredCount}/14</strong>
            </span>
          </div>
        )}
      </div>

      {!activeProfile && (
        <div className="rounded-2xl border border-[#E6DFD2] bg-[#FFFDF8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-[#544C44]">
            프로필을 만들면 내가 써 본 일기 카드에 색깔이 켜지고 횟수가 모여요.
          </p>
          <button
            type="button"
            onClick={onGoSettings}
            className="min-h-[40px] rounded-xl bg-[#35302B] px-4 py-2 text-xs font-semibold text-[#FFFDF8] hover:bg-[#4A433C] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            프로필 만들기
          </button>
        </div>
      )}

      {allCompleted && activeProfile && (
        <div className="flex items-start gap-3.5 rounded-3xl border border-[#E8D288] bg-[#FCF6E0] p-5 sm:p-6">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFFDF8] border border-[#E8D288] text-[#9A7214]">
            <PartyPopper className="h-6 w-6" />
          </span>
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#5E4409]">
              열네 빛깔을 모두 만났어요!
            </h2>
            <p className="mt-1 text-sm text-[#6B5014]">
              {activeProfile.name}님이 14가지 일기를 모두 공책에 써 보았어요. 앞으로도 좋아하는 방식으로 자유롭게 이어 가세요.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-9">
        {AREA_LIST.map((area) => (
          <section key={area.id} className="space-y-3.5">
            <div className="flex items-center gap-2 pb-2 border-b border-[#E6DFD2]">
              <AreaIcon areaId={area.id} className="h-5 w-5" />
              <h2 className={`font-display text-lg font-bold ${area.textClass}`}>{area.name}</h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
              {area.diaryIds.map((id) => {
                const diary = DIARY_TYPE_MAP[id];
                const count = countsByType[id] ?? 0;
                const unlocked = count > 0;

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onOpenDiaryType(id)}
                    className={`flex flex-col items-center rounded-2xl border p-4 sm:p-5 text-center transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527A3C] ${
                      unlocked
                        ? `${area.borderClass} ${area.bgClass} shadow-sm`
                        : 'border-[#E6DFD2] bg-[#F5F1E9]/80 hover:bg-[#EFEAE0]'
                    }`}
                  >
                    <span
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl border ${
                        unlocked
                          ? 'border-[#E6DFD2] bg-[#FFFDF8]'
                          : 'border-[#E2DCD0] bg-[#FAF7F0]/70'
                      }`}
                    >
                      <DiaryTypeIcon id={id} className="h-12 w-12" dimmed={!unlocked} />
                    </span>

                    <h3
                      className={`mt-3 font-display text-base font-bold ${
                        unlocked ? area.textClass : 'text-[#7A7167]'
                      }`}
                    >
                      {diary.name}
                    </h3>

                    <p
                      className={`mt-1 text-xs tabular-nums ${
                        unlocked ? 'font-semibold text-[#3E3731]' : 'text-[#968D82]'
                      }`}
                    >
                      {unlocked ? `${count}편 작성` : '안내 보기'}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
