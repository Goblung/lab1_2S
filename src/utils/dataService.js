
import tasksData from '../data/tasks.json';

const STORAGE_KEY = 'todo-tasks';

export const loadTasks = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasksData));
    return tasksData;
  } catch (error) {
    console.error('Ошибка загрузки задач:', error);
    return tasksData;
  }
};

export const saveTasks = (updatedTasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
  } catch (error) {
    console.error('Ошибка сохранения задач:', error);
  }
};
