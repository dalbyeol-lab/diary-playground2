import type { DiaryExampleItem, DiaryTypeId, GradeGroup } from '../../types/diary';
import { EXAMPLES_PART_1 } from './part1';
import { EXAMPLES_PART_2 } from './part2';
import { EXAMPLES_PART_3 } from './part3';

export const ALL_EXAMPLES: DiaryExampleItem[] = [
  ...EXAMPLES_PART_1,
  ...EXAMPLES_PART_2,
  ...EXAMPLES_PART_3,
];

export function getExamplesByTypeAndGrade(
  diaryTypeId: DiaryTypeId,
  gradeGroup: GradeGroup
): DiaryExampleItem[] {
  return ALL_EXAMPLES.filter(
    (item) => item.diaryTypeId === diaryTypeId && item.gradeGroup === gradeGroup
  );
}
