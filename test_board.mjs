import assert from 'node:assert/strict';
import test from 'node:test';
import { moveTask, restoreTasks, samples, visibleTasks } from './state.mjs';

test('task moves do not mutate the previous state', () => {
  const result = moveTask(samples, 'sample-1', 'Done');
  assert.equal(result[0].column, 'Done');
  assert.equal(samples[0].column, 'Backlog');
});

test('limits active work to three tasks', () => {
  const full = [...samples, { id: 'new', column: 'In progress' }, { id: 'another', column: 'In progress' }];
  assert.throws(() => moveTask(full, 'sample-1', 'In progress'), /Finish or move/);
  assert.equal(moveTask(full, 'sample-3', 'Done')[2].column, 'Done');
});

test('filters by title and preserves an intentionally empty saved board', () => {
  assert.deepEqual(visibleTasks(samples, ' CHECKOUT ').map(task => task.id), ['sample-3']);
  assert.deepEqual(restoreTasks('[]'), []);
  assert.throws(() => restoreTasks('[{}]'), /Invalid saved tasks/);
});
