import type {
  AppStorageData,
  DiaryRecord,
  DiaryTypeId,
  GradeLevel,
  UserProfile,
} from '../types/diary';
import { DIARY_TYPES } from '../data/diaryMeta';

const STORAGE_KEY = 'diary-playground-v1';
const CURRENT_VERSION = 1;

const VALID_DIARY_IDS = new Set<string>(DIARY_TYPES.map((d) => d.id));
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function createEmptyStorage(): AppStorageData {
  return {
    version: CURRENT_VERSION,
    profiles: [],
    activeProfileId: null,
    records: [],
  };
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function isValidDateString(str: unknown): str is string {
  if (typeof str !== 'string' || !DATE_REGEX.test(str)) return false;
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

export function isValidGrade(grade: unknown): grade is GradeLevel {
  return typeof grade === 'number' && Number.isInteger(grade) && grade >= 0 && grade <= 6;
}

export interface BackupValidationResult {
  valid: boolean;
  error?: string;
  data?: AppStorageData;
  profileCount?: number;
  recordCount?: number;
}

export function validateBackupData(raw: unknown): BackupValidationResult {
  if (!raw || typeof raw !== 'object') {
    return { valid: false, error: '올바른 JSON 파일 형식이 아니에요.' };
  }

  const obj = raw as Record<string, unknown>;
  if (!Array.isArray(obj.profiles) || !Array.isArray(obj.records)) {
    return {
      valid: false,
      error: '일기 놀이터 백업 파일에 필요한 프로필 또는 기록 항목이 없어요.',
    };
  }

  const seenProfileIds = new Set<string>();
  const profiles: UserProfile[] = [];

  for (const item of obj.profiles) {
    if (!item || typeof item !== 'object') {
      return { valid: false, error: '프로필 데이터 형식이 올바르지 않아요.' };
    }
    const p = item as Record<string, unknown>;
    if (typeof p.id !== 'string' || !p.id.trim()) {
      return { valid: false, error: '프로필 식별자(id)가 비어 있거나 잘못되었어요.' };
    }
    if (seenProfileIds.has(p.id)) {
      return { valid: false, error: '중복된 프로필 정보가 포함되어 있어요.' };
    }
    if (typeof p.name !== 'string' || !p.name.trim() || p.name.length > 30) {
      return { valid: false, error: '프로필 이름이 비어 있거나 너무 길어요.' };
    }
    if (!isValidGrade(p.grade)) {
      return { valid: false, error: '학년 정보가 올바르지 않아요 (7세~6학년).' };
    }
    seenProfileIds.add(p.id);
    profiles.push({
      id: p.id,
      name: p.name.trim(),
      grade: p.grade,
      createdAt: typeof p.createdAt === 'string' ? p.createdAt : new Date().toISOString(),
    });
  }

  const records: DiaryRecord[] = [];
  const seenRecordIds = new Set<string>();

  for (const item of obj.records) {
    if (!item || typeof item !== 'object') {
      return { valid: false, error: '작성 기록 데이터 형식이 올바르지 않아요.' };
    }
    const r = item as Record<string, unknown>;
    if (typeof r.id !== 'string' || !r.id.trim() || seenRecordIds.has(r.id)) {
      return { valid: false, error: '작성 기록 식별자(id)가 잘못되었거나 중복되었어요.' };
    }
    if (typeof r.profileId !== 'string' || !seenProfileIds.has(r.profileId)) {
      return { valid: false, error: '연결된 프로필을 찾을 수 없는 기록이 있어요.' };
    }
    if (!isValidDateString(r.date)) {
      return { valid: false, error: '작성 날짜 형식이 올바르지 않아요 (YYYY-MM-DD).' };
    }
    if (typeof r.diaryTypeId !== 'string' || !VALID_DIARY_IDS.has(r.diaryTypeId)) {
      return { valid: false, error: '알 수 없는 일기 갈래가 포함되어 있어요.' };
    }
    seenRecordIds.add(r.id);
    records.push({
      id: r.id,
      profileId: r.profileId,
      date: r.date,
      diaryTypeId: r.diaryTypeId as DiaryTypeId,
      createdAt: typeof r.createdAt === 'string' ? r.createdAt : new Date().toISOString(),
    });
  }

  const activeProfileId =
    typeof obj.activeProfileId === 'string' && seenProfileIds.has(obj.activeProfileId)
      ? obj.activeProfileId
      : profiles[0]?.id ?? null;

  return {
    valid: true,
    data: {
      version: CURRENT_VERSION,
      profiles,
      activeProfileId,
      records,
    },
    profileCount: profiles.length,
    recordCount: records.length,
  };
}

export function loadStorage(): AppStorageData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyStorage();
    const parsed = JSON.parse(raw);
    const result = validateBackupData(parsed);
    if (result.valid && result.data) {
      return result.data;
    }
    return createEmptyStorage();
  } catch {
    return createEmptyStorage();
  }
}

export function saveStorage(data: AppStorageData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // 저장 공간 부족 또는 사생활 보호 모드일 경우 조용히 무시
  }
}

export function exportBackupJson(data: AppStorageData): string {
  return JSON.stringify(
    {
      app: '일기 놀이터 – 열네 빛깔 글쓰기',
      exportedAt: new Date().toISOString(),
      version: CURRENT_VERSION,
      profiles: data.profiles,
      activeProfileId: data.activeProfileId,
      records: data.records,
    },
    null,
    2
  );
}
