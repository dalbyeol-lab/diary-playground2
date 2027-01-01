import type { DiaryPromptItem, GradeGroup } from '../types/diary';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 직전에 보여준 글감 ID들과 겹치지 않도록 연령·학년군 우선으로 count개 추천
 */
export function pickNonRepeatingPrompts(
  allPrompts: DiaryPromptItem[],
  gradeGroup: GradeGroup,
  excludeIds: string[],
  count = 3
): DiaryPromptItem[] {
  const excludeSet = new Set(excludeIds);
  const preferred = allPrompts.filter((p) => p.recommendedGroups.includes(gradeGroup));
  const others = allPrompts.filter((p) => !p.recommendedGroups.includes(gradeGroup));

  const freshPreferred = shuffle(preferred.filter((p) => !excludeSet.has(p.id)));
  const freshOthers = shuffle(others.filter((p) => !excludeSet.has(p.id)));

  const result: DiaryPromptItem[] = [];
  for (const item of freshPreferred) {
    if (result.length >= count) break;
    result.push(item);
  }
  for (const item of freshOthers) {
    if (result.length >= count) break;
    result.push(item);
  }

  // 만약 남은 후보가 부족하면 (거의 발생하지 않지만) 전체에서 중복 없이 보충
  if (result.length < count) {
    const used = new Set(result.map((r) => r.id));
    for (const item of shuffle(allPrompts)) {
      if (result.length >= count) break;
      if (!used.has(item.id)) {
        result.push(item);
        used.add(item.id);
      }
    }
  }

  return result;
}

export function pickRandomItem<T extends { id: string }>(
  items: T[],
  lastId: string | null
): T {
  if (items.length <= 1) return items[0];
  const candidates = items.filter((item) => item.id !== lastId);
  return candidates[Math.floor(Math.random() * candidates.length)];
}
