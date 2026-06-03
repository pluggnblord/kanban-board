// src/components/WipLimitModal/WipLimitModal.jsx
import React, { useState } from 'react';
import styles from './WipLimitModal.module.css';

const WipLimitModal = ({ columnId, currentLimit, onUpdate, onClose }) => {
  const [limit, setLimit] = useState(
    currentLimit === Infinity || currentLimit === null ? '' : currentLimit.toString()
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Если поле пустое - безлимитно, если число - устанавливаем лимит
    if (limit === '' || limit === null) {
      onUpdate(columnId, Infinity);
    } else {
      const numLimit = parseInt(limit);
      if (!isNaN(numLimit) && numLimit >= 0) {
        onUpdate(columnId, numLimit);
      }
    }
    
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3>Настройка WIP лимита</h3>
        <form onSubmit={handleSubmit}>
          <label className={styles.label}>
            Максимальное количество задач:
            <input
              type="number"
              value={limit}
              onChange={(e) => setLimit(e.target.value)}
              className={styles.input}
              min="0"
              placeholder="Без ограничений"
            />
          </label>
          <div className={styles.buttons}>
            <button type="submit" className={styles.submitButton}>
              Сохранить
            </button>
            <button 
              type="button" 
              className={styles.cancelButton}
              onClick={onClose}
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WipLimitModal;