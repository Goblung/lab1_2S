import EditableCell from './EditableCell';
import './TaskTable.css';

function TaskTable({ tasks, onDelete, onUpdate }) {
  const statusOptions = ['Активная задача', 'Задача выполнена', 'Задача отменена'];

  const formatDate = (dateString) => {
    return dateString;
  };

  const handleCellUpdate = (taskId, field, value) => {
    // Для статуса всегда сохраняем (пустой статус невозможен, так как выбирается из списка)
    if (field === 'status') {
      if (value) {
        onUpdate(taskId, field, value);
      }
      return;
    }
    // Для текстовых полей проверяем на пустое значение
    if (value.trim() === '') {
      return;
    }
    onUpdate(taskId, field, value);
  };

  return (
    <table className="task-table">
      <thead>
        <tr>
          <th>Описание</th>
          <th>Статус</th>
          <th>Дедлайн</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <tr key={task.id}>
            <td>
              <EditableCell
                value={task.description}
                onSave={(value) => handleCellUpdate(task.id, 'description', value)}
                type="text"
              />
            </td>
            <td>
              <EditableCell
                value={task.status}
                onSave={(value) => handleCellUpdate(task.id, 'status', value)}
                type="select"
                options={statusOptions}
              />
            </td>
            <td>
              <EditableCell
                value={task.deadline}
                onSave={(value) => handleCellUpdate(task.id, 'deadline', value)}
                type="date"
                taskStatus={task.status}
              />
            </td>
            <td>
              <button
                className="delete-button"
                onClick={() => onDelete(task.id)}
                aria-label="Удалить задачу"
                title="Удалить задачу"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/>
                </svg>
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TaskTable;
