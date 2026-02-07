export type Frequency = 'daily' | 'weekly';

export interface Habit{
    id: string,
    name: string,
    frequency: Frequency,
    completions: Date[]
}