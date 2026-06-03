import React, { useState } from 'react';
import styles from './WipLimitModal.module.css';

const WipLimitModal = ({ columnId, currentLimit, onUpdate, onClose }) => {
  const [limit, setLimit] = useState(
    currentLimit === Infinity ? '' : currentLimit
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(columnId, limit);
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