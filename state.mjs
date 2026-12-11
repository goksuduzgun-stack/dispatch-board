export const columns = ['Backlog', 'In progress', 'Done'];
export const activeLimit = 3;
export const priorities = ['Normal', 'High', 'Low'];

export const samples = [
  { id: 'sample-1', title: 'Review customer feedback', priority: 'High', column: 'Backlog' },
  { id: 'sample-2', title: 'Prepare release checklist', priority: 'Normal', column: 'Backlog' },
  { id: 'sample-3', title: 'Verify checkout on mobile', priority: 'High', column: 'In progress' },
  { id: 'sample-4', title: 'Publish onboarding guide', priority: 'Low', column: 'Done' },
];

export function moveTask(tasks, id, column) {
  if (!columns.includes(column)) throw new Error('Unknown destination.');
  const task = tasks.find(item => item.id === id);
  if (!task || task.column === column) return tasks;
  if (column === 'In progress' && tasks.filter(item => item.column === column).length >= activeLimit) {
    throw new Error('Finish or move an active task before starting another.');
  }
  return tasks.map(item => item.id === id ? { ...item, column } : item);
}

export function visibleTasks(tasks, query) {
  const normalized = query.trim().toLowerCase();
  return tasks.filter(task => task.title.toLowerCase().includes(normalized));
}

export function restoreTasks(value) {
  if (value === null) return samples;
  const parsed = JSON.parse(value);
  if (!Array.isArray(parsed) || !parsed.every(task =>
    task && typeof task.id === 'string' && typeof task.title === 'string' &&
    priorities.includes(task.priority) && columns.includes(task.column)
  ) || new Set(parsed.map(task => task.id)).size !== parsed.length) {
    throw new Error('Invalid saved tasks.');
  }
  return parsed;
}
