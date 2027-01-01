import React, { useRef, useState } from 'react';
import {
  Check,
  Download,
  Pencil,
  Plus,
  Trash2,
  Upload,
  UserCheck,
  UserRound,
} from 'lucide-react';
import { GRADE_OPTIONS } from '../../data/diaryMeta';
import {
  exportBackupJson,
  validateBackupData,
  type BackupValidationResult,
} from '../../services/storage';
import type { AppStorageData, GradeLevel, UserProfile } from '../../types/diary';
import { gradeLabel } from '../../types/diary';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { PWAInstallButton } from '../common/PWAInstallButton';

interface SettingsViewProps {
  data: AppStorageData;
  onAddProfile: (name: string, grade: GradeLevel) => void;
  onUpdateProfile: (id: string, name: string, grade: GradeLevel) => void;
  onDeleteProfile: (id: string) => void;
  onSelectProfile: (id: string | null) => void;
  onRestoreBackup: (restored: AppStorageData) => void;
  onResetAllRecords: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  data,
  onAddProfile,
  onUpdateProfile,
  onDeleteProfile,
  onSelectProfile,
  onRestoreBackup,
  onResetAllRecords,
}) => {
  const [formOpen, setFormOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<UserProfile | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [gradeInput, setGradeInput] = useState<GradeLevel>(1);
  const [formError, setFormError] = useState<string | null>(null);

  const [pendingDeleteProfile, setPendingDeleteProfile] = useState<UserProfile | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const [backupNotice, setBackupNotice] = useState<string | null>(null);
  const [pendingRestore, setPendingRestore] = useState<BackupValidationResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const openAddForm = () => {
    setEditingProfile(null);
    setNameInput('');
    setGradeInput(1);
    setFormError(null);
    setFormOpen(true);
  };

  const openEditForm = (p: UserProfile) => {
    setEditingProfile(p);
    setNameInput(p.name);
    setGradeInput(p.grade);
    setFormError(null);
    setFormOpen(true);
  };

  const handleSubmitProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setFormError('이름이나 별명을 입력해 주세요.');
      return;
    }
    if (trimmed.length > 20) {
      setFormError('이름은 20자 이내로 입력해 주세요.');
      return;
    }
    if (editingProfile) {
      onUpdateProfile(editingProfile.id, trimmed, gradeInput);
    } else {
      onAddProfile(trimmed, gradeInput);
    }
    setFormOpen(false);
    setEditingProfile(null);
    setNameInput('');
    setFormError(null);
  };

  const handleDownloadBackup = () => {
    const json = exportBackupJson(data);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `일기놀이터_백업_${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setBackupNotice('백업 파일을 기기에 저장했어요.');
    setTimeout(() => setBackupNotice(null), 4000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const validated = validateBackupData(parsed);
        if (!validated.valid) {
          setBackupNotice(`복원 실패: ${validated.error}`);
          return;
        }
        setPendingRestore(validated);
      } catch {
        setBackupNotice('복원 실패: 읽을 수 없는 JSON 파일이에요.');
      }
    };
    reader.onerror = () => {
      setBackupNotice('파일을 불러오지 못했어요.');
    };
    reader.readAsText(file, 'utf-8');
  };

  return (
    <div className="space-y-6 pb-4">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#35302B]">설정</h1>
        <p className="mt-1.5 text-sm sm:text-base text-[#665E55]">
          자녀 프로필을 관리하고, 기기에 저장된 기록을 백업하거나 복원할 수 있어요.
        </p>
      </div>

      {/* Profiles Section */}
      <section className="paper-card rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[#35302B]">사용자 프로필</h2>
            <p className="mt-0.5 text-xs sm:text-sm text-[#7A7167]">
              프로필마다 달력과 도감 기록이 완전히 따로 저장돼요.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddForm}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#456831] px-4 py-2 text-sm font-semibold text-white hover:bg-[#385627] transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>프로필 추가</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {/* Free browse mode (no profile) for teachers */}
          <button
            type="button"
            onClick={() => onSelectProfile(null)}
            className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors min-h-[60px] ${
              data.activeProfileId === null
                ? 'border-[#317096] bg-[#E9F3F8]'
                : 'border-[#EAE4D8] bg-[#FAF7F0]/60 hover:bg-[#F3EDE1]'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF8] border border-[#E6DFD2] text-[#317096]">
                <UserRound className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#35302B]">프로필 없이 자유롭게 보기</p>
                <p className="text-xs text-[#665E55]">교실 지도용이나 기록 없이 열람할 때 편해요.</p>
              </div>
            </div>
            {data.activeProfileId === null && (
              <span className="text-xs font-bold text-[#317096] shrink-0 whitespace-nowrap">선택됨</span>
            )}
          </button>

          {data.profiles.map((p) => {
            const isActive = data.activeProfileId === p.id;
            const recordCount = data.records.filter((r) => r.profileId === p.id).length;

            return (
              <div
                key={p.id}
                className={`flex items-center justify-between gap-2 rounded-2xl border p-4 transition-colors ${
                  isActive
                    ? 'border-[#C5D9B1] bg-[#EEF4E7]'
                    : 'border-[#EAE4D8] bg-[#FAF7F0]/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProfile(p.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      isActive
                        ? 'border-[#C5D9B1] bg-[#FFFDF8] text-[#2C4620]'
                        : 'border-[#E6DFD2] bg-[#FFFDF8] text-[#665E55]'
                    }`}
                  >
                    {isActive ? <UserCheck className="h-5 w-5" /> : <UserRound className="h-5 w-5" />}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-bold text-[#35302B] truncate">
                      {p.name}
                    </p>
                    <p className="text-xs text-[#665E55] tabular-nums">
                      {gradeLabel(p.grade)} · 기록 {recordCount}편
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  {isActive && (
                    <span className="hidden sm:inline-flex items-center gap-1 mr-1 text-xs font-bold text-[#2C4620]">
                      <Check className="h-3.5 w-3.5" />
                      선택됨
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => openEditForm(p)}
                    aria-label={`${p.name} 수정`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-[#544C44] hover:bg-[#FFFDF8] transition-colors"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDeleteProfile(p)}
                    aria-label={`${p.name} 삭제`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-[#B24E47] hover:bg-[#FFFDF8] transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}

          {data.profiles.length === 0 && (
            <p className="pt-2 text-xs text-[#7A7167]">
              아직 등록된 프로필이 없어요. 위 <strong>프로필 추가</strong> 버튼을 눌러 자녀의 별명과 학년을 등록해 보세요.
            </p>
          )}
        </div>
      </section>

      {/* PWA Home Screen Add */}
      <section className="paper-card rounded-3xl p-6 space-y-3">
        <h2 className="font-display text-xl font-bold text-[#35302B]">앱처럼 편리하게 쓰기</h2>
        <p className="text-sm text-[#665E55] leading-relaxed">
          스마트폰 홈 화면에 추가하면 별도 앱 설치 없이도 바로 열고, 오프라인에서도 지도 자료를 볼 수 있어요.
        </p>
        <div className="pt-1">
          <PWAInstallButton />
        </div>
      </section>

      {/* Backup & Restore */}
      <section className="paper-card rounded-3xl p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#35302B]">데이터 백업 및 복원</h2>
          <p className="mt-1 text-sm text-[#665E55] leading-relaxed">
            모든 프로필과 작성 기록은 외부 서버로 전송되지 않고 이 브라우저에만 저장돼요.
            기기를 바꾸거나 브라우저 데이터를 지우면 기록이 사라질 수 있으니, 가끔 JSON 파일로 백업해 두세요.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D8CEBC] bg-[#FAF7F0] px-4 py-3 text-sm font-semibold text-[#35302B] hover:bg-[#EFE9DD] transition-colors"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>백업 파일 저장 (JSON)</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D8CEBC] bg-[#FFFDF8] px-4 py-3 text-sm font-semibold text-[#35302B] hover:bg-[#F3EDE1] transition-colors"
          >
            <Upload className="h-4 w-4 shrink-0" />
            <span>백업 파일 불러오기</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {backupNotice && (
          <p role="status" className="rounded-xl bg-[#FAF7F0] border border-[#E6DFD2] px-4 py-3 text-sm text-[#35302B]">
            {backupNotice}
          </p>
        )}

        <div className="pt-4 border-t border-[#EFE9DD] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#35302B]">작성 기록 초기화</p>
            <p className="text-xs text-[#7A7167]">모든 프로필의 작성 기록을 비워요 (프로필은 유지).</p>
          </div>
          <button
            type="button"
            disabled={data.records.length === 0}
            onClick={() => setShowResetConfirm(true)}
            className="min-h-[40px] rounded-xl border border-[#E5C1BC] bg-[#FDF4F3] px-4 py-2 text-xs font-semibold text-[#A13E38] hover:bg-[#F9E6E4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            기록 모두 지우기
          </button>
        </div>
      </section>

      {/* Privacy & App Info */}
      <section className="rounded-2xl border border-[#E6DFD2] bg-[#FAF7F0] px-5 py-4 text-xs leading-relaxed text-[#7A7167] space-y-1">
        <p className="font-semibold text-[#544C44]">일기 놀이터 – 열네 빛깔 글쓰기</p>
        <p>하루하루, 생각이 자라는 글쓰기 · 일기는 공책에, 안내와 기록은 앱에서!</p>
        <p>
          개인정보 안내: 이름·학년·작성 기록은 사용자의 기기(브라우저 로컬 저장소)에만 보관되며 외부 서버로 전송되지 않아요.
        </p>
      </section>

      {/* Add / Edit Profile Modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#35302B]/40 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setFormOpen(false)}
        >
          <form
            onSubmit={handleSubmitProfile}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl bg-[#FFFDF8] border border-[#E6DFD2] p-6 shadow-xl space-y-4"
          >
            <h3 className="font-display text-lg font-bold text-[#35302B]">
              {editingProfile ? '프로필 수정하기' : '새 프로필 추가하기'}
            </h3>

            <div className="space-y-1.5">
              <label htmlFor="profile-name" className="block text-sm font-medium text-[#544C44]">
                이름 또는 별명
              </label>
              <input
                id="profile-name"
                type="text"
                maxLength={20}
                placeholder="예: 첫째, 바다, 민트"
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  setFormError(null);
                }}
                className="min-h-[44px] w-full rounded-xl border border-[#D8CEBC] bg-[#FAF7F0] px-3.5 py-2 text-sm text-[#35302B]"
                autoFocus
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="profile-grade" className="block text-sm font-medium text-[#544C44]">
                연령 · 학년
              </label>
              <select
                id="profile-grade"
                value={gradeInput}
                onChange={(e) => setGradeInput(Number(e.target.value) as GradeLevel)}
                className="min-h-[44px] w-full rounded-xl border border-[#D8CEBC] bg-[#FAF7F0] px-3.5 py-2 text-sm text-[#35302B]"
              >
                {GRADE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {formError && <p className="text-xs text-[#B24E47]">{formError}</p>}

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="min-h-[44px] rounded-xl border border-[#D8CEBC] bg-[#FAF7F0] px-4 py-2 text-sm font-medium text-[#544C44]"
              >
                취소
              </button>
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-[#456831] px-5 py-2 text-sm font-semibold text-white hover:bg-[#385627]"
              >
                {editingProfile ? '저장' : '추가'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Profile Confirm */}
      <ConfirmDialog
        open={!!pendingDeleteProfile}
        title="프로필을 삭제할까요?"
        description={
          pendingDeleteProfile
            ? `${pendingDeleteProfile.name} 프로필과 연결된 일기 작성 기록이 함께 삭제되며 되돌릴 수 없어요.`
            : ''
        }
        confirmLabel="삭제"
        danger
        onCancel={() => setPendingDeleteProfile(null)}
        onConfirm={() => {
          if (pendingDeleteProfile) onDeleteProfile(pendingDeleteProfile.id);
          setPendingDeleteProfile(null);
        }}
      />

      {/* Reset All Records Confirm */}
      <ConfirmDialog
        open={showResetConfirm}
        title="작성 기록을 모두 초기화할까요?"
        description={`현재 저장된 ${data.records.length}편의 작성 기록이 모두 사라져요. 필요하다면 먼저 백업 파일을 저장해 주세요.`}
        confirmLabel="모두 지우기"
        danger
        onCancel={() => setShowResetConfirm(false)}
        onConfirm={() => {
          onResetAllRecords();
          setShowResetConfirm(false);
          setBackupNotice('작성 기록을 모두 초기화했어요.');
        }}
      />

      {/* Restore Backup Confirm */}
      <ConfirmDialog
        open={!!pendingRestore?.valid}
        title="백업 파일로 복원할까요?"
        description={
          pendingRestore?.valid
            ? `파일 내용: 프로필 ${pendingRestore.profileCount}개, 작성 기록 ${pendingRestore.recordCount}편\n\n복원을 진행하면 현재 이 기기에 저장된 프로필과 기록이 백업 파일 내용으로 바뀌어요.`
            : ''
        }
        confirmLabel="복원하기"
        onCancel={() => setPendingRestore(null)}
        onConfirm={() => {
          if (pendingRestore?.data) {
            onRestoreBackup(pendingRestore.data);
            setBackupNotice(
              `복원 완료! 프로필 ${pendingRestore.profileCount}개와 기록 ${pendingRestore.recordCount}편을 불러왔어요.`
            );
          }
          setPendingRestore(null);
        }}
      />
    </div>
  );
};
