import { Task } from '../types/task';

export const INITIAL_TASKS: Task[] = [
  {
    id: 1,
    title: 'Submit SIS 3 Mobile App',
    notes: 'Verify GitHub Pages deep links, screenshot on iPhone, and check npx tsc --noEmit.',
    priority: 'High',
    createdAt: '2026-11-29',
  },
  {
    id: 2,
    title: 'Review SAP S/4HANA Order Workflow',
    notes: 'Complete sales order creation and delivery verification exercises for coursework.',
    priority: 'Medium',
    createdAt: '2026-11-30',
  },
  {
    id: 3,
    title: 'Practice Spanish Mood Vocabulary',
    notes: 'Finish Vitamina A1 workbook exercises using hacer, poner, and dar with mood nouns.',
    priority: 'Low',
    createdAt: '2026-12-01',
  },
];
