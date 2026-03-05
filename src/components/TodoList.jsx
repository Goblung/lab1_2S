import { useState, useEffect } from 'react';
import TaskTable from './TaskTable';
import AddTaskPopup from './AddTaskPopup';
import FilterBar from './FilterBar';
import { loadTasks, saveTasks } from '../utils/dataService';
import './TodoList.css';

function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('Все задачи');
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const loadedTasks = loadTasks();
    setTasks(loadedTasks);
  }, []);

  const handleAddTask = (newTask) => {
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    setShowPopup(false);
  };

  const handleDeleteTask = (taskId) => {
    const updatedTasks = tasks.filter(task => task.id !== taskId);
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  const handleUpdateTask = (taskId, field, value) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, [field]: value } : task
    );
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  const getFilteredTasks = () => {
    switch (filter) {
      case 'Все задачи':
        return tasks;
      case 'Активные задачи':
        return tasks.filter(task => task.status === 'Активная задача');
      case 'Завершенные задачи':
        return tasks.filter(task => 
          task.status === 'Задача выполнена' || task.status === 'Задача отменена'
        );
      default:
        return tasks;
    }
  };

  return (
    <div className="todo-list">
      <FilterBar currentFilter={filter} onFilterChange={setFilter} />
      <TaskTable
        tasks={getFilteredTasks()}
        onDelete={handleDeleteTask}
        onUpdate={handleUpdateTask}
      />
      <button className="add-task-button" onClick={() => setShowPopup(true)}>
        Добавить задачу
      </button>
      {showPopup && (
        <AddTaskPopup
          onClose={() => setShowPopup(false)}
          onAdd={handleAddTask}
          nextId={tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1}
        />
      )}
    </div>
  );
}

export default TodoList;
