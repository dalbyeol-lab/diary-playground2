import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Pencil, Plus, Trash2, UserPlus } from 'lucide-react';
import { AREA_LIST, AREA_MAP, DIARY_TYPES, DIARY_TYPE_MAP } from '../../data/diaryMeta';
import type { DiaryRecord, DiaryTypeId, UserProfile } from '../../types/diary';
import {
  formatKoreanDate,
  formatWeekday,
  getMonthDays,
  getTodayString,
  toDateString,
} from '../../utils/date';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { DiaryTypeIcon } from '../icons/DiaryIcons';

interface CalendarViewProps {
  activeProfile: UserProfile | null;
  profileRecords: DiaryRecord[];
  onAddRecord: (diaryTypeId: DiaryTypeId, date: string) => void;
  onUpdateRecord: (recordId: string, diaryTypeId: DiaryTypeId, date: string) => void;
  onDeleteRecord: (recordId: string) => void;
  onGoSettings: () => void;
  onOpenDiaryType: (id: DiaryTypeId) => void;
}

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export const CalendarView: React.FC<CalendarViewProps> = ({
  activeProfile,
  profileRecords,
  onAddRecord,
  onUpdateRecord,
  onDeleteRecord,
  onGoSettings,
  onOpenDiaryType,
}) => {
  const todayStr = getTodayString();
  const [todayY, todayM] = todayStr.split('-').map(Number);

  const [year, setYear] = useState(todayY);
  const [monthIndex, setMonthIndex] = useState(todayM - 1);
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);

  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState<DiaryRecord | null>(null);
  const [formDiaryType, setFormDiaryType] = useState<DiaryTypeId>('life');
  const [formDate, setFormDate] = useState<string>(todayStr);
  const [pendingDelete, setPendingDelete] = useState<DiaryRecord | null>(null);

  const cells = useMemo(() => getMonthDays(year, monthIndex), [year, monthIndex]);
  const monthPrefix = `${year}-${String(monthIndex + 1).padStart(2, '0')}`;

  const recordsByDate = useMemo(() => {
    const map: Record<string, DiaryRecord[]> = {};
    for (const r of profileRecords) {
      if (!map[r.date]) map[r.date] = [];
      map[r.date].push(r);
    }
    return map;
  }, [profileRecords]);

  const monthCount = useMemo(
    () => profileRecords.filter((r) => r.date.startsWith(monthPrefix)).length,
    [profileRecords, monthPrefix]
  );

  const selectedRecords = recordsByDate[selectedDate] ?? [];

  const handlePrevMonth = () => {
    if (monthIndex === 0) {
      setYear((y) => y - 1);
      setMonthIndex(11);
    } else {
      setMonthIndex((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (monthIndex === 11) {
      setYear((y) => y + 1);
      setMonthIndex(0);
    } else {
      setMonthIndex((m) => m + 1);
    }
  };

  const openAddForm = () => {
    setEditingRecord(null);
    setFormDiaryType('life');
    setFormDate(selectedDate);
    setShowForm(true);
  };

  const openEditForm = (rec: DiaryRecord) => {
    setEditingRecord(rec);
    setFormDiaryType(rec.diaryTypeId);
    setFormDate(rec.date);
    setShowForm(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingRecord) {
      onUpdateRecord(editingRecord.id, formDiaryType, formDate);
    } else {
      onAddRecord(formDiaryType, formDate);
    }
    setSelectedDate(formDate);
    setShowForm(false);
    setEditingRecord(null);
  };

  if (!activeProfile) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35302B]">일기 달력</h1>
          <p className="mt-1.5 text-sm sm:text-base text-[#665E55]">
            공책에 작성한 날짜와 일기 종류를 한눈에 살펴볼 수 있어요.
          </p>
        </div>

        <div className="paper-card rounded-3xl p-8 text-center space-y-4">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FCF6E0] border border-[#E8D288] text-[#5E4409]">
            <UserPlus className="h-7 w-7" />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-[#35302B]">
              먼저 사용자 프로필을 만들어 주세요
            </h2>
            <p className="mt-2 text-sm text-[#665E55] leading-relaxed">
              회원가입 없이 이 기기에만 안전하게 저장돼요.<br />
              교실에서 지도 자료만 볼 때는 프로필 없이 자유롭게 이용하실 수 있어요.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoSettings}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#35302B] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] hover:bg-[#4A433C] transition-colors"
          >
            프로필 설정으로 가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35302B]">일기 달력</h1>
          <p className="mt-1 text-sm text-[#665E55] tabular-nums">
            {activeProfile.name} · {monthIndex + 1}월 작성 횟수 <strong className="text-[#35302B]">{monthCount}편</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setYear(todayY);
            setMonthIndex(todayM - 1);
            setSelectedDate(todayStr);
          }}
          className="min-h-[40px] rounded-xl border border-[#D8CEBC] bg-[#FFFDF8] px-3.5 py-2 text-xs font-semibold text-[#544C44] hover:bg-[#F3EDE1] transition-colors whitespace-nowrap"
        >
          오늘로 이동
        </button>
      </div>

      {/* Area Color Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#665E55]">
        {AREA_LIST.map((area) => (
          <span key={area.id} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: area.dotColor }}
            />
            <span>{area.name}</span>
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
        {/* Calendar Grid */}
        <section className="paper-card rounded-3xl p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="이전 달"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6DFD2] bg-[#FAF7F0] text-[#35302B] hover:bg-[#EFE9DD] transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#35302B] tabular-nums">
              {year}년 {monthIndex + 1}월
            </h2>
            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="다음 달"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6DFD2] bg-[#FAF7F0] text-[#35302B] hover:bg-[#EFE9DD] transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-1">
            {WEEKDAYS.map((w, i) => (
              <div
                key={w}
                className={`py-1.5 text-center text-xs font-semibold ${
                  i === 0 ? 'text-[#B24E47]' : i === 6 ? 'text-[#317096]' : 'text-[#7A7167]'
                }`}
              >
                {w}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {cells.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="min-h-[58px] sm:min-h-[76px]" />;
              }
              const dateStr = toDateString(year, monthIndex, day);
              const dayRecords = recordsByDate[dateStr] ?? [];
              const isToday = dateStr === todayStr;
              const isSelected = dateStr === selectedDate;
              const dayOfWeek = idx % 7;

              return (
                <button
                  key={dateStr}
                  type="button"
                  onClick={() => setSelectedDate(dateStr)}
                  className={`flex min-h-[58px] sm:min-h-[76px] flex-col items-center justify-start gap-1 rounded-xl border p-1 sm:p-1.5 text-center transition-colors ${
                    isSelected
                      ? 'border-[#35302B] bg-[#F4EFE4]'
                      : isToday
                        ? 'border-[#9EC398] bg-[#EEF4E7]/60'
                        : 'border-transparent hover:bg-[#FAF7F0]'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs tabular-nums font-semibold ${
                      isToday
                        ? 'bg-[#527A3C] text-white'
                        : dayOfWeek === 0
                          ? 'text-[#B24E47]'
                          : dayOfWeek === 6
                            ? 'text-[#317096]'
                            : 'text-[#35302B]'
                    }`}
                  >
                    {day}
                  </span>

                  {dayRecords.length > 0 && (
                    <div className="flex w-full flex-col items-center gap-0.5">
                      {/* Mobile: colored area dots */}
                      <div className="flex flex-wrap items-center justify-center gap-0.5 sm:hidden">
                        {dayRecords.slice(0, 4).map((r) => {
                          const area = AREA_MAP[DIARY_TYPE_MAP[r.diaryTypeId].areaId];
                          return (
                            <span
                              key={r.id}
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: area.dotColor }}
                            />
                          );
                        })}
                        {dayRecords.length > 4 && (
                          <span className="text-[9px] text-[#665E55] font-bold">
                            +{dayRecords.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Desktop: compact diary names */}
                      <div className="hidden sm:flex w-full flex-col gap-0.5">
                        {dayRecords.slice(0, 2).map((r) => {
                          const d = DIARY_TYPE_MAP[r.diaryTypeId];
                          const area = AREA_MAP[d.areaId];
                          return (
                            <span
                              key={r.id}
                              className={`truncate rounded px-1 py-0.5 text-[10px] font-medium leading-tight ${area.surfaceClass} ${area.textClass}`}
                            >
                              {d.name.replace('일기', '')}
                            </span>
                          );
                        })}
                        {dayRecords.length > 2 && (
                          <span className="text-[10px] font-semibold text-[#7A7167] tabular-nums">
                            +{dayRecords.length - 2}편
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Selected Day Records Panel */}
        <section className="paper-card rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#EFE9DD]">
            <div>
              <p className="text-xs text-[#7A7167]">선택한 날짜</p>
              <h3 className="font-display text-lg font-bold text-[#35302B] tabular-nums">
                {formatKoreanDate(selectedDate)} ({formatWeekday(selectedDate)})
              </h3>
            </div>
            <button
              type="button"
              onClick={openAddForm}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-xl bg-[#456831] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#385627] transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>기록 추가</span>
            </button>
          </div>

          {selectedRecords.length === 0 ? (
            <div className="py-6 text-center text-sm text-[#7A7167]">
              이 날짜에 남겨진 작성 기록이 없어요.
            </div>
          ) : (
            <ul className="space-y-2.5">
              {selectedRecords.map((rec) => {
                const diary = DIARY_TYPE_MAP[rec.diaryTypeId];
                const area = AREA_MAP[diary.areaId];
                return (
                  <li
                    key={rec.id}
                    className={`flex items-center justify-between gap-2 rounded-2xl border ${area.borderClass} ${area.bgClass}/75 p-3`}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenDiaryType(rec.diaryTypeId)}
                      className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF8] border border-[#E6DFD2]">
                        <DiaryTypeIcon id={rec.diaryTypeId} className="h-7 w-7" />
                      </span>
                      <div className="min-w-0">
                        <p className={`text-sm font-bold truncate ${area.textClass}`}>{diary.name}</p>
                        <p className="text-[11px] text-[#665E55]">{area.name}</p>
                      </div>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditForm(rec)}
                        aria-label={`${diary.name} 기록 수정`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[#544C44] hover:bg-[#FFFDF8] transition-colors"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDelete(rec)}
                        aria-label={`${diary.name} 기록 삭제`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-[#B24E47] hover:bg-[#FFFDF8] transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* Add / Edit Record Modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#35302B]/40 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowForm(false)}
        >
          <form
            onSubmit={handleSaveForm}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl bg-[#FFFDF8] border border-[#E6DFD2] p-6 shadow-xl space-y-4"
          >
            <h3 className="font-display text-lg font-bold text-[#35302B]">
              {editingRecord ? '작성 기록 수정하기' : '작성 기록 추가하기'}
            </h3>

            <div className="space-y-1.5">
              <label htmlFor="cal-record-date" className="block text-sm font-medium text-[#544C44]">
                작성 날짜
              </label>
              <input
                id="cal-record-date"
                type="date"
                required
                max={todayStr}
                value={formDate}
                onChange={(e) => setFormDate(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#D8CEBC] bg-[#FAF7F0] px-3 py-2 text-sm text-[#35302B] tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cal-record-type" className="block text-sm font-medium text-[#544C44]">
                일기 종류
              </label>
              <select
                id="cal-record-type"
                value={formDiaryType}
                onChange={(e) => setFormDiaryType(e.target.value as DiaryTypeId)}
                className="min-h-[44px] w-full rounded-xl border border-[#D8CEBC] bg-[#FAF7F0] px-3 py-2 text-sm text-[#35302B]"
              >
                {DIARY_TYPES.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({AREA_MAP[d.areaId].shortName})
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="min-h-[44px] rounded-xl border border-[#D8CEBC] bg-[#FAF7F0] px-4 py-2 text-sm font-medium text-[#544C44]"
              >
                취소
              </button>
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-[#456831] px-5 py-2 text-sm font-semibold text-white hover:bg-[#385627]"
              >
                {editingRecord ? '수정 저장' : '추가'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={!!pendingDelete}
        title="이 기록을 지울까요?"
        description={
          pendingDelete
            ? `${formatKoreanDate(pendingDelete.date)}의 ${DIARY_TYPE_MAP[pendingDelete.diaryTypeId].name} 기록을 삭제해요.`
            : ''
        }
        confirmLabel="삭제"
        danger
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) onDeleteRecord(pendingDelete.id);
          setPendingDelete(null);
        }}
      />
    </div>
  );
};
