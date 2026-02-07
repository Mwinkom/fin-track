import { Category } from "./category.model";

export type GoalType = 'financial' | 'habit' | 'expense';

export interface Goal {
  id: string;
  title: string;
  type: GoalType;
  deadline: Date;
  targetAmount?: number;
  targetCount?: number;
  relatedHabitId?: string;
  relatedCategory?: Category;
}