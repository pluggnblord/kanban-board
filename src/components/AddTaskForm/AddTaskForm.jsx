import React, { useState } from 'react';
import styles from './AddTaskForm.module.css';

const AddTaskForm = ({ onAdd }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title || title.trim().length < 3) {
      alert('Название задачи должно содержать минимум 3 символа');
      return;
    }

    const success = onAdd(title, description);
    if (success) {
      setTitle('');
      setDescription('');
      setIsOpen(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        className={styles.addButton}
        onClick={() => setIsOpen(true)}
      >
        + Добавить задачу
      </button>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Название задачи (мин. 3 символа)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className={styles.input}
        autoFocus
      />
      <textarea
        placeholder="Описание задачи (опционально)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className={styles.textarea}
        rows={3}
      />
      <div className={styles.buttons}>
        <button type="submit" className={styles.submitButton}>
          Добавить
        </button>
        <button 
          type="button" 
          className={styles.cancelButton}
          onClick={() => {
            setIsOpen(false);
            setTitle('');
            setDescription('');
          }}
        >
          Отмена
        </button>
      </div>
    </form>
  );
};

export default AddTaskForm;