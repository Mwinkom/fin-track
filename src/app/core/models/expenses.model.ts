import { Category } from "./category.model"

 export interface Expense{
    id: string,
    title: string,
    amount: number,
    category: Category,
    accountId: string,
    date: Date,
    recurring: boolean,
    notes?: string
 }