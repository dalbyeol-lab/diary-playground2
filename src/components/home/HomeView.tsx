import React from 'react';
import { ArrowLeft, ArrowRight, BookMarked, CalendarDays } from 'lucide-react';
import { AREA_LIST, DIARY_TYPE_MAP } from '../../data/diaryMeta';
import type { DiaryTypeId, GradeLevel, UserProfile } from '../../types/diary';
import { shortGradeLabel } from '../../types/diary';
import { AreaIcon, DiaryTypeIcon } from '../icons/DiaryIcons';

const HERO_IMG = '/src/assets/images/hero_notebook_banner_1798789042557.jpg';
const GENRE_IMG = '/src/assets/images/card_pick_genre_1798789041216.jpg';
const TOPIC_IMG = '/src/assets/images/card_pick_topic_1798789042390.jpg';

interface HomeViewProps {
  mode: 'main' | 'genre-list';
  activeProfile: UserProfile | null;
  totalRecordCount: number;
  exploredCount: number;
  onEnterGenreList: () => void;
  onBackToMain: () => void;
  onSelectDiaryType: (id: DiaryTypeId) => void;
  onGoTopics: () => void;
  onGoCalendar: () => void;
  onGoCollection: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  mode,
  activeProfile,
  totalRecordCount,
  exploredCount,
  onEnterGenreList,
  onBackToMain,
  onSelectDiaryType,
  onGoTopics,
  onGoCalendar,
  onGoCollection,
}) => {
  if (mode === 'genre-list') {
    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <button
              type="button"
              onClick={onBackToMain}
              className="mb-2 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#665E55] hover:text-[#35302B] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>처음 화면으로</span>
            </button>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35302B]">
              일기 종류부터 고르기
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-[#665E55]">
              난이도가 아니라 글쓰기 목적에 따라 네 가지 영역, 열네 가지 일기를 모았어요.
            </p>
          </div>
          {activeProfile && (
            <p className="text-xs sm:text-sm text-[#665E55] tabular-nums">
              {activeProfile.name} · {shortGradeLabel(activeProfile.grade as GradeLevel)} 기준 안내
            </p>
          )}
        </div>

        <div className="space-y-10">
          {AREA_LIST.map((area) => (
            <section key={area.id} className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#E6DFD2]">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${area.surfaceClass} border ${area.borderClass}`}
                  >
                    <AreaIcon areaId={area.id} className="h-5 w-5" />
                  </span>
                  <h2 className={`font-display text-xl font-bold ${area.textClass}`}>
                    {area.name}
                  </h2>
                </div>
                <p className="text-sm text-[#665E55]">{area.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {area.diaryIds.map((id) => {
                  const item = DIARY_TYPE_MAP[id];
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onSelectDiaryType(id)}
                      className={`group flex items-start gap-4 rounded-2xl border ${area.borderClass} ${area.bgClass}/65 hover:${area.bgClass} p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527A3C] min-h-[100px]`}
                    >
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FFFDF8] border border-[#E6DFD2]/90">
                        <DiaryTypeIcon id={id} className="h-10 w-10" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`font-display text-lg font-bold ${area.textClass}`}>
                            {item.name}
                          </span>
                          <ArrowRight
                            className={`h-4 w-4 ${area.textClass} opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0`}
                          />
                        </div>
                        <p className="mt-1 text-sm leading-snug text-[#4E463F]">
                          {item.shortDesc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Calm stationery hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E6DFD2] bg-[#FAF7F0]">
        <img
          src={HERO_IMG}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-85 sm:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F0] via-[#FAF7F0]/92 to-[#FAF7F0]/35 sm:via-[#FAF7F0]/88 sm:to-transparent" />
        <div className="relative px-6 py-8 sm:px-10 sm:py-12 max-w-xl">
          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#35302B] leading-tight [text-wrap:balance]">
            일기 놀이터
            <span className="block text-xl sm:text-2xl font-normal text-[#544C44] mt-1">
              열네 빛깔 글쓰기
            </span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#544C44] leading-relaxed">
            하루하루, 생각이 자라는 글쓰기
          </p>
          <p className="mt-4 text-xs sm:text-sm text-[#7A7167]">
            일기는 공책에 쓰고, 오늘의 갈래와 글감은 이곳에서 찾아보세요.
          </p>
        </div>
      </section>

      {/* Two Dominant Start Menus */}
      <section aria-label="글쓰기 시작하기" className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        <button
          type="button"
          onClick={onEnterGenreList}
          className="group flex flex-col overflow-hidden rounded-3xl border border-[#C5D9B1] bg-[#FFFDF8] text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527A3C]"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EEF4E7]">
            <img
              src={GENRE_IMG}
              alt="14가지 색깔의 일기 갈래 카드와 색연필 일러스트"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
            <div>
              <p className="text-xs font-semibold text-[#527A3C]">방법 1 · 14가지 갈래</p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-[26px] font-bold text-[#2C4620]">
                일기 종류부터 고르기
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#544C44] leading-relaxed">
                오늘은 관찰일기를 써 볼까?
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between pt-4 border-t border-[#EAE4D8]">
              <span className="text-sm font-semibold text-[#527A3C]">갈래 살펴보기</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4E7] text-[#2C4620] transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={onGoTopics}
          className="group flex flex-col overflow-hidden rounded-3xl border border-[#B0D3E6] bg-[#FFFDF8] text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#317096]"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E9F3F8]">
            <img
              src={TOPIC_IMG}
              alt="다양한 일상 글감이 담긴 유리병 일러스트"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
            <div>
              <p className="text-xs font-semibold text-[#317096]">방법 2 · 같은 글감, 열네 빛깔</p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-[26px] font-bold text-[#1C4863]">
                글감부터 고르기
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#544C44] leading-relaxed">
                오늘 있었던 일을 어떻게 써 볼까?
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between pt-4 border-t border-[#EAE4D8]">
              <span className="text-sm font-semibold text-[#317096]">글감 찾아보기</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E9F3F8] text-[#1C4863] transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </button>
      </section>

      {/* Secondary Quiet Shortcuts: Calendar & Collection */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={onGoCalendar}
          className="paper-card flex items-center justify-between gap-4 rounded-2xl p-5 text-left transition-colors hover:bg-[#FCF9F2] min-h-[76px]"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCF6E0] border border-[#E8D288] text-[#5E4409] shrink-0">
              <CalendarDays className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-[#35302B]">일기 달력</h3>
              <p className="mt-0.5 text-xs sm:text-sm text-[#665E55] tabular-nums">
                {activeProfile
                  ? `${activeProfile.name} · 모두 ${totalRecordCount}편 기록`
                  : '날짜별로 작성한 일기 살펴보기'}
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-[#8A8177] shrink-0" />
        </button>

        <button
          type="button"
          onClick={onGoCollection}
          className="paper-card flex items-center justify-between gap-4 rounded-2xl p-5 text-left transition-colors hover:bg-[#FCF9F2] min-h-[76px]"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3EEF8] border border-[#CEB9E2] text-[#442B5E] shrink-0">
              <BookMarked className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-[#35302B]">일기 도감</h3>
              <p className="mt-0.5 text-xs sm:text-sm text-[#665E55] tabular-nums">
                {activeProfile
                  ? `열네 가지 중 ${exploredCount}/14가지 경험`
                  : '열네 빛깔 일기 카드 열어 보기'}
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-[#8A8177] shrink-0" />
        </button>
      </section>
    </div>
  );
};
