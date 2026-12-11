import { activeLimit, columns, moveTask, restoreTasks, visibleTasks } from './state.mjs';

const storageKey = 'dispatch-board-v1';
const status = document.querySelector('#status');
const lanes = document.querySelector('#lanes');
const search = document.querySelector('#search');
const titleInput = document.querySelector('#title');
let tasks;

try {
  tasks = restoreTasks(localStorage.getItem(storageKey));
} catch {
  tasks = restoreTasks(null);
  status.textContent = 'Saved tasks could not be loaded. Showing sample tasks.';
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function save(nextTasks, message) {
  tasks = nextTasks;
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
    status.textContent = message;
  } catch {
    status.textContent = message + ' Browser storage is unavailable.';
  }
  render();
}

function card(task) {
  const item = element('li', '', 'card');
  const priority = element('span', task.priority + ' priority', 'priority');
  priority.dataset.priority = task.priority;
  const actions = element('div', '', 'controls');
  const label = element('label', 'Status');
  const select = element('select');
  select.setAttribute('aria-label', 'Status for ' + task.title);
  for (const column of columns) {
    select.add(new Option(column, column, false, column === task.column));
  }
  select.addEventListener('change', () => {
    try {
      const destination = select.value;
      save(moveTask(tasks, task.id, destination), 'Task moved to ' + destination + '.');
      lanes.querySelector('[data-task-id="' + CSS.escape(task.id) + '"] select')?.focus();
    } catch (error) {
      status.textContent = error.message;
      select.value = task.column;
    }
  });
  const remove = element('button', 'Remove');
  remove.type = 'button';
  remove.setAttribute('aria-label', 'Remove ' + task.title);
  remove.addEventListener('click', () => {
    save(tasks.filter(item => item.id !== task.id), 'Task removed.');
    titleInput.focus();
  });
  label.append(select);
  actions.append(label, remove);
  item.dataset.taskId = task.id;
  item.append(priority, element('h3', task.title), actions);
  return item;
}

function render() {
  const matching = visibleTasks(tasks, search.value);
  lanes.replaceChildren();
  for (const column of columns) {
    const lane = element('section', '', 'lane');
    const list = element('ul', '', 'tasks');
    const items = matching.filter(task => task.column === column);
    lane.append(element('h2', column + ' · ' + items.length));
    list.append(...items.map(card));
    lane.append(items.length ? list : element('p', 'No matching tasks', 'empty'));
    lanes.append(lane);
  }
  const active = tasks.filter(task => task.column === 'In progress').length;
  const done = tasks.filter(task => task.column === 'Done').length;
  document.querySelector('#total').textContent = tasks.length;
  document.querySelector('#active').textContent = active + ' / ' + activeLimit;
  document.querySelector('#done').textContent = (tasks.length ? Math.round(done / tasks.length * 100) : 0) + '%';
}

document.querySelector('#add-task').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const title = data.get('title').trim();
  if (!title) {
    status.textContent = 'Enter a task title.';
    titleInput.focus();
    return;
  }
  const task = { id: crypto.randomUUID(), title, priority: data.get('priority'), column: 'Backlog' };
  event.currentTarget.reset();
  search.value = '';
  save([...tasks, task], 'Task added.');
  titleInput.focus();
});
search.addEventListener('input', render);
render();
