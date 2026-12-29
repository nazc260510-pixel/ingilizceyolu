import type { GradeLevel } from '@/src/types/curriculum';
import type { WorkshopUnitContent } from '@/src/types/workshop';
import { WORKSHOP_GRADE_2 } from '@/src/data/workshopGrade2';
import { WORKSHOP_GRADE_3 } from '@/src/data/workshopGrade3';
import { WORKSHOP_GRADE_4 } from '@/src/data/workshopGrade4';
import { WORKSHOP_GRADE_5 } from '@/src/data/workshopGrade5';
import { WORKSHOP_GRADE_6 } from '@/src/data/workshopGrade6';
import { WORKSHOP_GRADE_7 } from '@/src/data/workshopGrade7';
import { WORKSHOP_GRADE_8 } from '@/src/data/workshopGrade8';

export const WORKSHOP_GRADES: GradeLevel[] = [2, 3, 4, 5, 6, 7, 8];

export const ALL_WORKSHOP_UNITS: WorkshopUnitContent[] = [
  ...WORKSHOP_GRADE_2,
  ...WORKSHOP_GRADE_3,
  ...WORKSHOP_GRADE_4,
  ...WORKSHOP_GRADE_5,
  ...WORKSHOP_GRADE_6,
  ...WORKSHOP_GRADE_7,
  ...WORKSHOP_GRADE_8,
];

export function getWorkshopUnitsByGrade(grade: GradeLevel): WorkshopUnitContent[] {
  return ALL_WORKSHOP_UNITS.filter((unit) => unit.grade === grade);
}
