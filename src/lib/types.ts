export type Category = 'academic' | 'wellbeing' | 'financial' | 'technical' | 'career';

export type Priority = 'low' | 'medium' | 'high';

export type TicketStatus = 'open' | 'in_progress' | 'resolved';

export interface SupportTicket {
  id: string;
  student_name: string;
  email: string;
  category: Category;
  priority: Priority;
  subject: string;
  message: string;
  ai_summary: string | null;
  status: TicketStatus;
  created_at: string;
}

export interface SupportResource {
  id: string;
  title: string;
  description: string;
  category: Category;
  location: string;
  hours: string | null;
  contact: string | null;
  url: string | null;
  tags: string[];
}

export interface NewTicket {
  student_name: string;
  email: string;
  category: Category;
  priority: Priority;
  subject: string;
  message: string;
}

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'academic', label: 'Academic' },
  { value: 'wellbeing', label: 'Wellbeing' },
  { value: 'financial', label: 'Financial' },
  { value: 'technical', label: 'Technical' },
  { value: 'career', label: 'Career' },
];

export const CATEGORY_STYLES: Record<Category, { chip: string; dot: string; label: string }> = {
  academic: { chip: 'bg-sky-50 text-sky-700 border-sky-200', dot: 'bg-sky-500', label: 'Academic' },
  wellbeing: { chip: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500', label: 'Wellbeing' },
  financial: { chip: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500', label: 'Financial' },
  technical: { chip: 'bg-slate-100 text-slate-700 border-slate-200', dot: 'bg-slate-500', label: 'Technical' },
  career: { chip: 'bg-rose-50 text-rose-700 border-rose-200', dot: 'bg-rose-500', label: 'Career' },
};

export const PRIORITY_STYLES: Record<Priority, { chip: string; label: string }> = {
  low: { chip: 'bg-slate-50 text-slate-600 border-slate-200', label: 'Low' },
  medium: { chip: 'bg-amber-50 text-amber-700 border-amber-200', label: 'Medium' },
  high: { chip: 'bg-red-50 text-red-700 border-red-200', label: 'High' },
};

export const STATUS_STYLES: Record<TicketStatus, { chip: string; label: string }> = {
  open: { chip: 'bg-sky-50 text-sky-700 border-sky-200', label: 'Open' },
  in_progress: { chip: 'bg-amber-50 text-amber-700 border-amber-200', label: 'In progress' },
  resolved: { chip: 'bg-emerald-50 text-emerald-700 border-emerald-200', label: 'Resolved' },
};
