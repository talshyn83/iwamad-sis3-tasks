export interface Task {
  id: number;
  title: string;
  notes: string;
  priority: 'Low' | 'Medium' | 'High';
  createdAt: string;
}
