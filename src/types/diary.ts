export type AreaId = 'experience' | 'discovery' | 'thinking' | 'expression';

export type DiaryTypeId =
  | 'life'
  | 'experience'
  | 'travel'
  | 'observation'
  | 'explanation'
  | 'study'
  | 'reading'
  | 'opinion'
  | 'news'
  | 'nie'
  | 'description'
  | 'letter'
  | 'story'
  | 'poem';

export type GradeLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = 7세(예비 초등)

export type GradeGroup = 'pre' | 'low' | 'mid' | 'high';

export interface GradeGroupMeta {
  id: GradeGroup;
  label: string;
  shortLabel: string;
  rangeText: string;
  sentenceGuide: string;
  questionGuide: string;
  checkGuide: string;
  talkFirst?: boolean;
}

export interface AreaMeta {
  id: AreaId;
  name: string;
  shortName: string;
  description: string;
  bgClass: string;
  surfaceClass: string;
  borderClass: string;
  textClass: string;
  accentBgClass: string;
  dotColor: string;
  hexBg: string;
  hexAccent: string;
  hexBorder: string;
  diaryIds: DiaryTypeId[];
}

export interface DiaryComparison {
  targetId: DiaryTypeId;
  targetName: string;
  difference: string;
}

export interface DiaryTypeMeta {
  id: DiaryTypeId;
  name: string;
  areaId: AreaId;
  shortDesc: string;
  meaning: string;
  purpose: string;
  coreTip: string;
  comparisons: DiaryComparison[];
  questions: Record<GradeGroup, string[]>;
  steps: Record<GradeGroup, string[]>;
  sentenceStarters: string[];
  selfChecks: Record<GradeGroup, string[]>;
  preSchoolGuide?: string;
}

export interface DiaryPromptItem {
  id: string;
  text: string;
  category: string;
  recommendedGroups: GradeGroup[];
}

export interface DiaryExampleItem {
  id: string;
  diaryTypeId: DiaryTypeId;
  gradeGroup: GradeGroup;
  title: string;
  topicTag: string;
  content: string;
}

export type SharedTopicCategory =
  | '일상생활'
  | '가족'
  | '친구'
  | '학교'
  | '자연'
  | '계절'
  | '특별한 경험';

export interface SharedTopicRecommendation {
  diaryTypeId: DiaryTypeId;
  direction: string;
}

export interface SharedTopic {
  id: string;
  title: string;
  category: SharedTopicCategory;
  summary: string;
  recommendations: SharedTopicRecommendation[];
}

export interface UserProfile {
  id: string;
  name: string;
  grade: GradeLevel;
  createdAt: string;
}

export interface DiaryRecord {
  id: string;
  profileId: string;
  date: string; // YYYY-MM-DD
  diaryTypeId: DiaryTypeId;
  createdAt: string;
}

export interface AppStorageData {
  version: number;
  profiles: UserProfile[];
  activeProfileId: string | null;
  records: DiaryRecord[];
}

export type NavTab = 'home' | 'topics' | 'calendar' | 'collection' | 'settings';

export interface SelectedTopicContext {
  topicId: string;
  title: string;
  direction: string;
  from: 'topics';
}

export function gradeToGroup(grade: GradeLevel): GradeGroup {
  if (grade === 0) return 'pre';
  if (grade <= 2) return 'low';
  if (grade <= 4) return 'mid';
  return 'high';
}

export function gradeLabel(grade: GradeLevel): string {
  if (grade === 0) return '7세 (예비 초등)';
  return `초등학교 ${grade}학년`;
}

export function shortGradeLabel(grade: GradeLevel): string {
  if (grade === 0) return '7세·예비 초등';
  return `${grade}학년`;
}
