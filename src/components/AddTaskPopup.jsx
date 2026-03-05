import { useState } from 'react';
import './AddTaskPopup.css';

function AddTaskPopup({ onClose, onAdd, nextId }) {
  const [formData, setFormData] = useState({
    description: '',
    status: 'Активная задача',
    deadline: ''
  });
  const [errors, setErrors] = useState({});

  const statusOptions = ['Активная задача', 'Задача выполнена', 'Задача отменена'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.description.trim()) {
      newErrors.description = 'Необходимо указать описание задачи';
    }
    
    if (!formData.status) {
      newErrors.status = 'Необходимо указать статус задачи';
    }
    
    if (!formData.deadline.trim()) {
      newErrors.deadline = 'Необходимо указать дедлайн';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    const parts = dateString.split('.');
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    return dateString;
  };

  const formatDateFromInput = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (!isNaN(date.getTime())) {
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}.${month}.${year}`;
    }
    return dateString;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    const newTask = {
      id: nextId,
      description: formData.description.trim(),
      status: formData.status,
      deadline: formatDateFromInput(formData.deadline)
    };

    onAdd(newTask);
    setFormData({
      description: '',
      status: 'Активная задача',
      deadline: ''
    });
    setErrors({});
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="popup-backdrop" onClick={handleBackdropClick}>
      <div className="popup-content">
        <h2>Добавить задачу</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="description">Описание *</label>
            <input
              type="text"
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className={errors.description ? 'error' : ''}
            />
            {errors.description && (
              <span className="error-message">{errors.description}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="status">Статус *</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={errors.status ? 'error' : ''}
            >
              {statusOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.status && (
              <span className="error-message">{errors.status}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="deadline">Дедлайн *</label>
            <input
              type="date"
              id="deadline"
              name="deadline"
              value={formatDateForInput(formData.deadline)}
              onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
              className={errors.deadline ? 'error' : ''}
            />
            {errors.deadline && (
              <span className="error-message">{errors.deadline}</span>
            )}
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="cancel-button">
              Отмена
            </button>
            <button type="submit" className="submit-button">
              Создать задачу
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTaskPopup;
