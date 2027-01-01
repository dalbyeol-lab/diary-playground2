import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Shuffle, X } from 'lucide-react';
import { AREA_MAP, DIARY_TYPE_MAP } from '../../data/diaryMeta';
import { SHARED_TOPIC_CATEGORIES, SHARED_TOPICS } from '../../data/sharedTopics';
import type {
  DiaryTypeId,
  SelectedTopicContext,
  SharedTopic,
  SharedTopicCategory,
} from '../../types/diary';
import { pickRandomItem } from '../../utils/random';
import { DiaryTypeIcon } from '../icons/DiaryIcons';

interface TopicPickerViewProps {
  onSelectDiaryWithTopic: (diaryTypeId: DiaryTypeId, context: SelectedTopicContext) => void;
}

export const TopicPickerView: React.FC<TopicPickerViewProps> = ({
  onSelectDiaryWithTopic,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'전체' | SharedTopicCategory>('전체');
  const [activeTopic, setActiveTopic] = useState<SharedTopic | null>(null);
  const lastRandomIdRef = useRef<string | null>(null);

  const filteredTopics = useMemo(() => {
    if (selectedCategory === '전체') return SHARED_TOPICS;
    return SHARED_TOPICS.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  const handleRandomTopic = () => {
    const pool = filteredTopics.length > 0 ? filteredTopics : SHARED_TOPICS;
    const picked = pickRandomItem(pool, lastRandomIdRef.current ?? activeTopic?.id ?? null);
    lastRandomIdRef.current = picked.id;
    setActiveTopic(picked);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35302B]">
            같은 글감, 열네 빛깔 글쓰기
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#665E55]">
            하나의 경험도 어떤 일기로 쓰느냐에 따라 전혀 다른 이야기가 돼요.
          </p>
        </div>
        <button
          type="button"
          onClick={handleRandomTopic}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#317096] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#265D7E] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Shuffle className="h-4 w-4 shrink-0" />
          <span>글감 랜덤 뽑기</span>
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="글감 분류"
        className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1"
      >
        {(['전체', ...SHARED_TOPIC_CATEGORIES] as const).map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[40px] rounded-xl px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isSelected
                  ? 'bg-[#35302B] text-[#FFFDF8]'
                  : 'bg-[#FFFDF8] border border-[#E6DFD2] text-[#544C44] hover:bg-[#F3EDE1]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Active Topic Recommendation Panel */}
      {activeTopic && (
        <section
          aria-live="polite"
          className="rounded-3xl border border-[#B0D3E6] bg-[#FFFDF8] p-5 sm:p-7 shadow-sm space-y-5"
        >
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EAE4D8]">
            <div>
              <p className="text-xs font-semibold text-[#317096]">
                {activeTopic.category} · 추천 일기 {activeTopic.recommendations.length}가지
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#35302B]">
                {activeTopic.title}
              </h2>
              <p className="mt-1.5 text-sm text-[#665E55]">{activeTopic.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTopic(null)}
              aria-label="추천 창 닫기"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[#7A7167] hover:bg-[#F3EDE1] transition-colors shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="text-sm font-medium text-[#544C44]">
            이 글감으로 쓰고 싶은 일기를 하나 골라 보세요.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {activeTopic.recommendations.map((rec) => {
              const diary = DIARY_TYPE_MAP[rec.diaryTypeId];
              const area = AREA_MAP[diary.areaId];
              return (
                <button
                  key={rec.diaryTypeId}
                  type="button"
                  onClick={() =>
                    onSelectDiaryWithTopic(rec.diaryTypeId, {
                      topicId: activeTopic.id,
                      title: activeTopic.title,
                      direction: rec.direction,
                      from: 'topics',
                    })
                  }
                  className={`group flex items-center gap-3.5 rounded-2xl border ${area.borderClass} ${area.bgClass}/70 hover:${area.bgClass} p-4 text-left transition-all hover:-translate-y-0.5 min-h-[84px]`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF8] border border-[#E6DFD2]">
                    <DiaryTypeIcon id={rec.diaryTypeId} className="h-9 w-9" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#665E55]">
                      <span className={`font-bold text-base ${area.textClass}`}>{diary.name}</span>
                      <span aria-hidden="true">·</span>
                      <span>{area.shortName}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#3E3731] leading-snug">{rec.direction}</p>
                  </div>
                  <ArrowRight className={`h-4 w-4 shrink-0 ${area.textClass} group-hover:translate-x-0.5 transition-transform`} />
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Topics List */}
      <div className="space-y-2.5">
        <p className="text-xs text-[#7A7167] tabular-nums">
          {selectedCategory === '전체' ? '전체' : selectedCategory} 글감 {filteredTopics.length}개
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredTopics.map((topic) => {
            const isSelected = activeTopic?.id === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => {
                  setActiveTopic(topic);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all min-h-[108px] ${
                  isSelected
                    ? 'border-[#317096] bg-[#E9F3F8] shadow-sm'
                    : 'border-[#E6DFD2] bg-[#FFFDF8] hover:border-[#C5BCAE] hover:bg-[#FCF9F2]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#7A7167]">
                    <span>{topic.category}</span>
                    <span className="tabular-nums">추천 {topic.recommendations.length}가지</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-[#35302B] leading-snug">
                    {topic.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs text-[#665E55] line-clamp-1">
                  {topic.recommendations.map((r) => DIARY_TYPE_MAP[r.diaryTypeId].name).join(' · ')}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
