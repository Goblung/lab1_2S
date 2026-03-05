import { useState, useRef, useEffect } from 'react';
import './EditableCell.css';

function EditableCell({ value, onSave, type = 'text', options = [], taskStatus = '' }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const inputRef = useRef(null);
  const selectRef = useRef(null);

  useEffect(() => {
    setEditValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing) {
      if (type === 'select' && selectRef.current) {
        selectRef.current.focus();
      } else if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  }, [isEditing, type]);

  const handleClick = () => {
    setIsEditing(true);
    setEditValue(value);
  };

  const handleBlur = () => {
    if (type === 'select') {
      // Для статуса всегда сохраняем значение, если оно изменилось (пустой статус невозможен)
      if (editValue !== value && editValue) {
        onSave(editValue);
      }
    } else if (type === 'date') {
      // Для дедлайна проверяем на пустое значение
      if (editValue.trim() !== '' && editValue !== value) {
        onSave(editValue);
      } else if (editValue.trim() === '') {
        setEditValue(value);
      }
    } else {
      // Для текстовых полей проверяем на пустое значение
      if (editValue.trim() !== '' && editValue !== value) {
        onSave(editValue);
      } else if (editValue.trim() === '') {
        setEditValue(value);
      }
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleBlur();
    } else if (e.key === 'Escape') {
      setEditValue(value);
      setIsEditing(false);
    }
  };

  const handleChange = (e) => {
    setEditValue(e.target.value);
  };

  const getStatusClass = () => {
    if (type === 'select') {
      if (value === 'Активная задача') return 'status-active';
      if (value === 'Задача выполнена' || value === 'Задача отменена') return 'status-completed';
    }
    if (type === 'date') {
      // Цвет дедлайна зависит от статуса задачи
      if (taskStatus === 'Активная задача') return 'status-active';
      if (taskStatus === 'Задача выполнена' || taskStatus === 'Задача отменена') return 'status-completed';
    }
    return '';
  };

  const formatDateForInput = (dateString) => {
    const parts = dateString.split('.');
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    return dateString;
  };

  const formatDateFromInput = (dateString) => {
    const date = new Date(dateString);
    if (!isNaN(date.getTime())) {
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      return `${day}.${month}.${year}`;
    }
    return dateString;
  };

  if (isEditing) {
    if (type === 'select') {
      return (
        <div className={`editable-cell select-cell ${getStatusClass()}`}>
          <select
            ref={selectRef}
            value={editValue}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="status-select"
          >
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <span className="dropdown-icon">▼</span>
        </div>
      );
    } else if (type === 'date') {
      return (
        <div className={`editable-cell date-cell ${getStatusClass()}`}>
          <input
            ref={inputRef}
            type="date"
            value={formatDateForInput(editValue)}
            onChange={(e) => setEditValue(formatDateFromInput(e.target.value))}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className={`date-input ${getStatusClass()}`}
          />
        </div>
      );
    } else {
      return (
        <div className="editable-cell text-cell">
          <input
            ref={inputRef}
            type="text"
            value={editValue}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="text-input"
          />
        </div>
      );
    }
  }

  return (
    <div
      className={`editable-cell display-cell ${getStatusClass()}`}
      onClick={handleClick}
    >
      <span className="cell-value">{value}</span>
      {type === 'select' && <span className="dropdown-icon">▼</span>}
    </div>
  );
}

export default EditableCell;
