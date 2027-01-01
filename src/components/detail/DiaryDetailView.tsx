import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  List,
  MessageCircle,
  Shuffle,
  X,
} from 'lucide-react';
import { AREA_MAP, DIARY_TYPE_MAP, GRADE_GROUPS } from '../../data/diaryMeta';
import { getExamplesByTypeAndGrade } from '../../data/examples';
import { PROMPTS_BY_TYPE } from '../../data/promptsByType';
import type {
  DiaryPromptItem,
  DiaryRecord,
  DiaryTypeId,
  GradeGroup,
  SelectedTopicContext,
  UserProfile,
} from '../../types/diary';
import { gradeToGroup } from '../../types/diary';
import { formatKoreanDate, getTodayString } from '../../utils/date';
import { pickNonRepeatingPrompts } from '../../utils/random';
import { DiaryTypeIcon } from '../icons/DiaryIcons';

interface DiaryDetailViewProps {
  diaryTypeId: DiaryTypeId;
  topicContext: SelectedTopicContext | null;
  activeProfile: UserProfile | null;
  profileRecords: DiaryRecord[];
  onBack: () => void;
  onAddRecord: (diaryTypeId: DiaryTypeId, date: string) => void;
  onGoSettings: () => void;
  onOpenOtherDiary: (id: DiaryTypeId) => void;
}

export const DiaryDetailView: React.FC<DiaryDetailViewProps> = ({
  diaryTypeId,
  topicContext,
  activeProfile,
  profileRecords,
  onBack,
  onAddRecord,
  onGoSettings,
  onOpenOtherDiary,
}) => {
  const diary = DIARY_TYPE_MAP[diaryTypeId];
  const area = AREA_MAP[diary.areaId];
  const defaultGroup: GradeGroup = activeProfile ? gradeToGroup(activeProfile.grade) : 'low';

  const [exampleGroup, setExampleGroup] = useState<GradeGroup>(defaultGroup);
  const [starterOpen, setStarterOpen] = useState(false);
  const [showAllPrompts, setShowAllPrompts] = useState(false);
  const [promptFilter, setPromptFilter] = useState<string>('전체');
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [selectedDate, setSelectedDate] = useState<string>(getTodayString());
  const [showDuplicatePrompt, setShowDuplicatePrompt] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const lastTapRef = useRef<number>(0);

  const allPrompts = PROMPTS_BY_TYPE[diaryTypeId];
  const promptCategories = useMemo(
    () => ['전체', ...Array.from(new Set(allPrompts.map((p) => p.category)))],
    [allPrompts]
  );

  const [recommendedPrompts, setRecommendedPrompts] = useState<DiaryPromptItem[]>(() =>
    pickNonRepeatingPrompts(allPrompts, defaultGroup, [], 3)
  );
  const [selectedPromptText, setSelectedPromptText] = useState<string | null>(
    topicContext ? topicContext.title : null
  );

  useEffect(() => {
    setExampleGroup(defaultGroup);
  }, [defaultGroup, diaryTypeId]);

  useEffect(() => {
    setRecommendedPrompts(pickNonRepeatingPrompts(PROMPTS_BY_TYPE[diaryTypeId], defaultGroup, [], 3));
    setSelectedPromptText(topicContext ? topicContext.title : null);
    setCheckedItems({});
    setStarterOpen(false);
    setShowDuplicatePrompt(false);
    setSaveMessage(null);
    setPromptFilter('전체');
    setShowAllPrompts(false);
  }, [diaryTypeId, topicContext, defaultGroup]);

  const handleShufflePrompts = () => {
    const exclude = recommendedPrompts.map((p) => p.id);
    setRecommendedPrompts(pickNonRepeatingPrompts(allPrompts, exampleGroup, exclude, 3));
  };

  const examples = useMemo(
    () => getExamplesByTypeAndGrade(diaryTypeId, exampleGroup),
    [diaryTypeId, exampleGroup]
  );

  const existingSameDayCount = useMemo(() => {
    if (!activeProfile) return 0;
    return profileRecords.filter(
      (r) => r.date === selectedDate && r.diaryTypeId === diaryTypeId
    ).length;
  }, [activeProfile, profileRecords, selectedDate, diaryTypeId]);

  const groupMeta = GRADE_GROUPS.find((g) => g.id === exampleGroup)!;
  const activeQuestions = diary.questions[exampleGroup];
  const activeSteps = diary.steps[exampleGroup];
  const activeChecks = diary.selfChecks[exampleGroup];

  const handleCompleteClick = () => {
    if (!activeProfile) {
      onGoSettings();
      return;
    }
    const now = Date.now();
    if (now - lastTapRef.current < 800) return; // 실수로 빠른 중복 클릭 방지
    lastTapRef.current = now;

    if (existingSameDayCount > 0 && !showDuplicatePrompt) {
      setShowDuplicatePrompt(true);
      return;
    }

    onAddRecord(diaryTypeId, selectedDate);
    setShowDuplicatePrompt(false);
    setSaveMessage(`${formatKoreanDate(selectedDate)} · ${diary.name} 기록을 남겼어요.`);
    setTimeout(() => setSaveMessage(null), 4000);
  };

  const handleForceAddAnother = () => {
    if (!activeProfile) return;
    onAddRecord(diaryTypeId, selectedDate);
    setShowDuplicatePrompt(false);
    setSaveMessage(`${formatKoreanDate(selectedDate)} · ${diary.name} 한 편 더 기록했어요.`);
    setTimeout(() => setSaveMessage(null), 4000);
  };

  const filteredAllPrompts = useMemo(() => {
    if (promptFilter === '전체') return allPrompts;
    return allPrompts.filter((p) => p.category === promptFilter);
  }, [allPrompts, promptFilter]);

  return (
    <div className="space-y-8 pb-6">
      {/* Top Return & Header */}
      <div>
        <button
          type="button"
          onClick={onBack}
          className="mb-3 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#665E55] hover:text-[#35302B] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{topicContext ? '글감 목록으로 돌아가기' : '이전 화면으로'}</span>
        </button>

        <div className={`rounded-3xl border ${area.borderClass} ${area.bgClass} p-6 sm:p-7`}>
          <div className="flex items-start gap-4">
            <span className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl bg-[#FFFDF8] border border-[#E6DFD2]">
              <DiaryTypeIcon id={diaryTypeId} className="h-12 w-12 sm:h-14 sm:w-14" />
            </span>
            <div className="min-w-0 flex-1">
              <p className={`text-xs font-semibold ${area.textClass}`}>{area.name}</p>
              <h1 className="mt-0.5 font-display text-2xl sm:text-3xl font-bold text-[#35302B]">
                {diary.name}
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-[#4A433C] leading-relaxed">
                {diary.shortDesc}
              </p>
            </div>
          </div>

          {topicContext && (
            <div className="mt-5 rounded-2xl bg-[#FFFDF8] border border-[#E6DFD2] p-4">
              <p className="text-xs font-semibold text-[#317096]">선택한 글감</p>
              <p className="mt-1 text-base font-bold text-[#35302B]">{topicContext.title}</p>
              <p className="mt-1 text-sm text-[#544C44]">쓰기 방향: {topicContext.direction}</p>
            </div>
          )}
        </div>
      </div>

      {/* Level Switcher (applies to Questions, Steps, Examples, Self-check) */}
      <div className="space-y-2">
        <p className="text-xs text-[#7A7167]">
          안내 수준 선택
          {activeProfile ? ` · 기본 설정: ${GRADE_GROUPS.find((g) => g.id === defaultGroup)?.label}` : ' · 자유 열람 중'}
        </p>
        <div
          role="tablist"
          aria-label="학년군 안내 수준"
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-2xl bg-[#EFE9DD]"
        >
          {GRADE_GROUPS.map((g) => {
            const active = exampleGroup === g.id;
            return (
              <button
                key={g.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setExampleGroup(g.id);
                  setCheckedItems({});
                }}
                className={`min-h-[42px] rounded-xl px-2 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#FFFDF8] text-[#35302B] shadow-sm'
                    : 'text-[#665E55] hover:text-[#35302B]'
                }`}
              >
                {g.shortLabel}
                <span className="hidden sm:inline font-normal text-xs opacity-75"> ({g.rangeText})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 1: 어떤 일기인가요? */}
      <section className="paper-card rounded-3xl p-6 sm:p-7 space-y-4">
        <h2 className="font-display text-xl font-bold text-[#35302B]">1. 어떤 일기인가요?</h2>
        <p className="text-base leading-relaxed text-[#3E3731]">{diary.meaning}</p>
        <dl className="space-y-3 pt-2 border-t border-[#EFE9DD] text-sm leading-relaxed">
          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-1">
            <dt className="font-semibold text-[#544C44]">쓰는 목적</dt>
            <dd className="text-[#3E3731]">{diary.purpose}</dd>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-1">
            <dt className="font-semibold text-[#544C44]">글쓰기 핵심</dt>
            <dd className="text-[#3E3731]">{diary.coreTip}</dd>
          </div>
        </dl>

        {exampleGroup === 'pre' && diary.preSchoolGuide && (
          <div className="rounded-2xl bg-[#FCF6E0] border border-[#E8D288] p-4 text-sm leading-relaxed text-[#5E4409]">
            <p className="font-bold mb-1">7세·예비 초등 보호자님과 함께</p>
            <p>{diary.preSchoolGuide}</p>
          </div>
        )}

        {diary.comparisons.length > 0 && (
          <div className="pt-4 border-t border-[#EFE9DD] space-y-2.5">
            <p className="text-sm font-bold text-[#35302B]">비슷한 일기와 어떻게 다를까요?</p>
            {diary.comparisons.map((cmp) => (
              <div
                key={cmp.targetId}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl bg-[#FAF7F0] border border-[#E6DFD2] p-4 text-sm text-[#4A433C]"
              >
                <p className="leading-relaxed">
                  <strong className="text-[#35302B]">{cmp.targetName}와 비교: </strong>
                  {cmp.difference}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenOtherDiary(cmp.targetId)}
                  className="min-h-[38px] text-xs font-semibold text-[#317096] hover:underline whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  {cmp.targetName} 보기
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: 이런 글감은 어때요? */}
      <section className="paper-card rounded-3xl p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[#35302B]">2. 이런 글감은 어때요?</h2>
            <p className="mt-1 text-xs text-[#7A7167] tabular-nums">
              {groupMeta.label} 맞춤 추천 · 총 {allPrompts.length}개 글감
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShufflePrompts}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D8CEBC] bg-[#FAF7F0] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#35302B] hover:bg-[#EFE9DD] transition-colors whitespace-nowrap shrink-0"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>다른 글감 뽑기</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAllPrompts(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D8CEBC] bg-[#FFFDF8] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#544C44] hover:bg-[#F3EDE1] transition-colors whitespace-nowrap shrink-0"
            >
              <List className="h-3.5 w-3.5" />
              <span>전체 글감 보기</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {recommendedPrompts.map((p) => {
            const isPicked = selectedPromptText === p.text;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPromptText(isPicked ? null : p.text)}
                className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors min-h-[56px] ${
                  isPicked
                    ? `${area.borderClass} ${area.bgClass}`
                    : 'border-[#EAE4D8] bg-[#FAF7F0]/70 hover:bg-[#F3EDE1]'
                }`}
              >
                <div className="min-w-0">
                  <span className="text-sm sm:text-base font-medium text-[#35302B]">{p.text}</span>
                  <span className="ml-2 text-xs text-[#8A8177]">{p.category}</span>
                </div>
                {isPicked && <Check className={`h-4 w-4 shrink-0 ${area.textClass}`} />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 3: 생각을 열어요 */}
      <section className="paper-card rounded-3xl p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-[#35302B]">3. 생각을 열어요</h2>
          <span className="text-xs text-[#7A7167]">{groupMeta.questionGuide}</span>
        </div>

        {selectedPromptText && (
          <p className="text-sm text-[#544C44] pb-2 border-b border-[#EFE9DD]">
            고른 글감: <strong className="text-[#35302B]">“{selectedPromptText}”</strong> 을(를) 떠올리며 답해 보세요.
          </p>
        )}

        {exampleGroup === 'pre' && (
          <div className="flex items-start gap-2.5 rounded-2xl bg-[#EEF4E7] border border-[#C5D9B1] p-3.5 text-sm text-[#2C4620]">
            <MessageCircle className="h-4 w-4 mt-0.5 shrink-0" />
            <span>공책에 쓰기 전에 오늘 있었던 일과 기분을 보호자에게 말로 먼저 들려주세요.</span>
          </div>
        )}

        <ol className="space-y-3">
          {activeQuestions.map((q, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#3E3731]">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${area.surfaceClass} ${area.textClass} tabular-nums`}
              >
                {idx + 1}
              </span>
              <span>{q}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Section 4: 이렇게 써 봐요 */}
      <section className="paper-card rounded-3xl p-6 sm:p-7 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#35302B]">4. 이렇게 써 봐요</h2>
          <p className="mt-1 text-xs sm:text-sm text-[#7A7167]">
            꼭 이 순서대로만 쓰지 않아도 괜찮아요. 막힐 때 참고만 해 보세요.
          </p>
        </div>

        <ol className="space-y-3">
          {activeSteps.map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 pb-3 border-b border-[#EFE9DD] last:border-b-0 last:pb-0 text-sm sm:text-base text-[#3E3731]"
            >
              <span className="mt-0.5 text-xs font-bold text-[#8A8177] shrink-0 whitespace-nowrap tabular-nums">
                {idx + 1}단계
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Section 5: 문장 시작 도우미 (collapsed by default) */}
      <section className="paper-card rounded-3xl overflow-hidden">
        <button
          type="button"
          onClick={() => setStarterOpen((prev) => !prev)}
          aria-expanded={starterOpen}
          className="flex w-full items-center justify-between gap-4 p-6 text-left hover:bg-[#FCF9F2] transition-colors min-h-[64px]"
        >
          <div>
            <h2 className="font-display text-xl font-bold text-[#35302B]">5. 문장 시작 도우미</h2>
            <p className="mt-0.5 text-xs sm:text-sm text-[#7A7167]">
              첫 문장을 쓰기 어려울 때만 펼쳐서 참고해 보세요.
            </p>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF7F0] border border-[#E6DFD2] text-[#544C44] shrink-0">
            {starterOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </span>
        </button>

        {starterOpen && (
          <div className="px-6 pb-6 pt-1 space-y-2.5 border-t border-[#EFE9DD]">
            {diary.sentenceStarters.map((line, i) => (
              <p
                key={i}
                className="rounded-xl bg-[#FAF7F0] px-4 py-3 text-sm sm:text-base text-[#3E3731]"
              >
                {line}
              </p>
            ))}
            <p className="pt-1 text-xs text-[#8A8177]">
              그대로 베끼지 않고 나만의 말로 바꾸어 써도 멋져요.
            </p>
          </div>
        )}
      </section>

      {/* Section 6: 예시 일기를 읽어요 */}
      <section className="paper-card rounded-3xl p-6 sm:p-7 space-y-5">
        <div>
          <h2 className="font-display text-xl font-bold text-[#35302B]">6. 예시 일기를 읽어요</h2>
          <p className="mt-1 text-xs sm:text-sm text-[#7A7167]">
            {groupMeta.label} · {groupMeta.sentenceGuide} · 예시 글은 정답이 아닌 참고 자료예요.
          </p>
        </div>

        <div className="space-y-4">
          {examples.map((ex, idx) => (
            <article
              key={ex.id}
              className="rounded-2xl border border-[#EAE4D8] bg-[#FAF7F0]/65 p-5 sm:p-6"
            >
              <div className="flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#E6DFD2]/80">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#35302B]">
                  {idx + 1}. {ex.title}
                </h3>
                <span className="text-xs text-[#8A8177] whitespace-nowrap shrink-0">
                  {ex.topicTag}
                </span>
              </div>
              <p className="mt-3 text-sm sm:text-base leading-[1.9] text-[#3E3731] whitespace-pre-line">
                {ex.content}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 7: 다 썼나요? (ephemeral self-check) */}
      <section className="paper-card rounded-3xl p-6 sm:p-7 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#35302B]">7. 다 썼나요?</h2>
          <p className="mt-1 text-xs sm:text-sm text-[#7A7167]">
            공책에 다 쓴 뒤 가볍게 스스로 확인해 보세요. 체크 내용은 따로 저장되지 않아요.
          </p>
        </div>

        <ul className="space-y-2.5">
          {activeChecks.map((item, idx) => {
            const checked = !!checkedItems[idx];
            return (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() =>
                    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }))
                  }
                  className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition-colors min-h-[48px] ${
                    checked
                      ? 'border-[#C5D9B1] bg-[#EEF4E7] text-[#2C4620]'
                      : 'border-[#EAE4D8] bg-[#FAF7F0]/60 text-[#3E3731] hover:bg-[#F3EDE1]'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      checked
                        ? 'border-[#527A3C] bg-[#527A3C] text-white'
                        : 'border-[#C5BCAE] bg-[#FFFDF8]'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span className="text-sm sm:text-base">{item}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Completion Record Section (NO text/title/memo input!) */}
      <section className="rounded-3xl border border-[#C5D9B1] bg-[#EEF4E7] p-6 sm:p-7 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#2C4620]">
            공책에 일기를 다 썼다면 기록해요
          </h2>
          <p className="mt-1 text-sm text-[#3F5E30]">
            일기 내용은 공책에 남기고, 여기에는 날짜와 일기 종류만 간단히 저장해요.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <label className="flex items-center gap-2 text-sm font-medium text-[#2C4620] shrink-0">
            <span>작성 날짜</span>
            <input
              type="date"
              value={selectedDate}
              max={getTodayString()}
              onChange={(e) => {
                setSelectedDate(e.target.value || getTodayString());
                setShowDuplicatePrompt(false);
              }}
              className="min-h-[44px] rounded-xl border border-[#B7CFA0] bg-[#FFFDF8] px-3 py-2 text-sm text-[#35302B] tabular-nums"
            />
          </label>

          <button
            type="button"
            onClick={handleCompleteClick}
            className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#456831] px-5 py-3 text-sm sm:text-base font-bold text-white shadow-sm hover:bg-[#385627] transition-colors whitespace-nowrap"
          >
            <Check className="h-5 w-5 shrink-0" />
            <span>공책에 일기 작성 완료</span>
          </button>
        </div>

        {!activeProfile && (
          <p className="text-xs text-[#3F5E30]">
            프로필을 만들면 기록이 달력과 도감에 저장돼요. 버튼을 누르면 프로필 설정 화면으로 이동해요.
          </p>
        )}

        {showDuplicatePrompt && activeProfile && (
          <div className="rounded-2xl border border-[#E8D288] bg-[#FCF6E0] p-4 space-y-3">
            <p className="text-sm text-[#5E4409] leading-relaxed">
              <strong>{formatKoreanDate(selectedDate)}</strong>에 이미 <strong>{diary.name}</strong> 기록이{' '}
              <span className="tabular-nums">{existingSameDayCount}</span>편 있어요.
              같은 날 실제로 한 편 더 썼다면 아래 버튼을 눌러 주세요.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleForceAddAnother}
                className="min-h-[40px] rounded-xl bg-[#8A6510] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#70510B] transition-colors"
              >
                한 편 더 기록하기
              </button>
              <button
                type="button"
                onClick={() => setShowDuplicatePrompt(false)}
                className="min-h-[40px] rounded-xl border border-[#DFD2A6] bg-[#FFFDF8] px-4 py-2 text-xs sm:text-sm font-medium text-[#5E4409] hover:bg-[#F5EBCB] transition-colors"
              >
                취소
              </button>
            </div>
          </div>
        )}

        {saveMessage && (
          <div
            role="status"
            className="rounded-xl bg-[#FFFDF8] border border-[#C5D9B1] px-4 py-3 text-sm font-semibold text-[#2C4620]"
          >
            {saveMessage}
          </div>
        )}
      </section>

      {/* All Prompts Modal */}
      {showAllPrompts && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#35302B]/40 backdrop-blur-[2px] p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowAllPrompts(false)}
        >
          <div
            className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-t-3xl sm:rounded-3xl bg-[#FFFDF8] border border-[#E6DFD2] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-[#EFE9DD]">
              <div>
                <h3 className="font-display text-lg font-bold text-[#35302B]">
                  {diary.name} 전체 글감 ({allPrompts.length}개)
                </h3>
                <p className="text-xs text-[#7A7167]">마음에 드는 글감을 눌러 선택할 수 있어요.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllPrompts(false)}
                aria-label="닫기"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-[#665E55] hover:bg-[#F3EDE1]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto px-6 py-3 border-b border-[#EFE9DD]">
              {promptCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setPromptFilter(cat)}
                  className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    promptFilter === cat
                      ? 'bg-[#35302B] text-[#FFFDF8]'
                      : 'bg-[#FAF7F0] text-[#544C44] hover:bg-[#EFE9DD]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
              {filteredAllPrompts.map((p) => {
                const picked = selectedPromptText === p.text;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedPromptText(p.text);
                      setShowAllPrompts(false);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors min-h-[48px] ${
                      picked
                        ? `${area.borderClass} ${area.bgClass}`
                        : 'border-[#EAE4D8] bg-[#FAF7F0]/60 hover:bg-[#F3EDE1]'
                    }`}
                  >
                    <span className="text-sm text-[#35302B]">{p.text}</span>
                    <span className="text-xs text-[#8A8177] shrink-0">{p.category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
