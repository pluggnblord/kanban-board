// src/components/TaskCard/TaskCard.jsx
import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import styles from './TaskCard.module.css';

const TaskCard = ({ task, columnId, onDelete, onUpdate, onClick }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ 
    id: task.id,
    data: {
      type: 'task',
      task,
      columnId
    }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 999 : 'auto',
  };

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editTitle.trim().length >= 3) {
      onUpdate({ title: editTitle });
      setIsEditing(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditTitle(task.title);
    }
  };

  const handleCardClick = (e) => {
    // Не открываем модальное окно если перетаскиваем
    if (!isDragging) {
      onClick();
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={styles.card}
      onClick={handleCardClick}
    >
      <div 
        className={styles.dragHandle} 
        {...attributes} 
        {...listeners}
      >
        ⠿
      </div>
      
      <div className={styles.content}>
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyPress}
            className={styles.editInput}
            autoFocus
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <>
            <h4 
              className={styles.title}
              onDoubleClick={handleDoubleClick}
            >
              {task.title}
            </h4>
            {task.description && (
              <p className={styles.description}>{task.description}</p>
            )}
            {task.assignee && (
              <div className={styles.assignee}>
                👤 Назначено
              </div>
            )}
            {task.comments.length > 0 && (
              <div className={styles.commentCount}>
                💬 {task.comments.length}
              </div>
            )}
          </>
        )}
      </div>

      <div className={styles.actions}>
        <button
          className={styles.deleteButton}
          onClick={(e) => {
            e.stopPropagation();
            if (window.confirm('Удалить задачу?')) {
              onDelete();
            }
          }}
          title="Удалить"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default TaskCard;