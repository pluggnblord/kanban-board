import React, { useState, useEffect } from 'react';
import { USERS } from '../../constants/mockData';
import styles from './TaskModal.module.css';

const TaskModal = ({ 
  task, 
  onClose, 
  onUpdate, 
  onDelete, 
  onAssign, 
  onAddComment,
  currentUser 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSave = () => {
    if (editedTitle.trim().length >= 3) {
      onUpdate({ title: editedTitle, description: editedDescription });
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Вы уверены, что хотите удалить эту задачу?')) {
      onDelete();
      onClose();
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      const userName = USERS.find(u => u.id === currentUser)?.name || 'Аноним';
      onAddComment(commentText, userName);
      setCommentText('');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          {isEditing ? (
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className={styles.editInput}
              autoFocus
              onBlur={handleSave}
              onKeyPress={(e) => e.key === 'Enter' && handleSave()}
            />
          ) : (
            <h2 
              className={styles.title}
              onClick={() => setIsEditing(true)}
            >
              {task.title}
            </h2>
          )}
          <button className={styles.closeButton} onClick={onClose}>✕</button>
        </div>

        <div className={styles.content}>
          <div className={styles.section}>
            <h3>Описание</h3>
            {isEditing ? (
              <textarea
                value={editedDescription}
                onChange={(e) => setEditedDescription(e.target.value)}
                className={styles.editTextarea}
                rows={4}
              />
            ) : (
              <p onClick={() => setIsEditing(true)}>
                {task.description || 'Нет описания'}
              </p>
            )}
          </div>

          <div className={styles.section}>
            <h3>Исполнитель</h3>
            <select
              value={task.assignee || ''}
              onChange={(e) => onAssign(e.target.value || null)}
              className={styles.select}
            >
              <option value="">Не назначен</option>
              {USERS.map(user => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.section}>
            <h3>Комментарии ({task.comments.length})</h3>
            <div className={styles.comments}>
              {task.comments.map(comment => (
                <div key={comment.id} className={styles.comment}>
                  <div className={styles.commentHeader}>
                    <strong>{comment.author}</strong>
                    <span className={styles.commentDate}>
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  <p>{comment.text}</p>
                </div>
              ))}
            </div>
            
            <form onSubmit={handleAddComment} className={styles.addComment}>
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Добавить комментарий..."
                rows={3}
                className={styles.commentInput}
              />
              <button 
                type="submit" 
                className={styles.commentButton}
                disabled={!commentText.trim()}
              >
                Отправить
              </button>
            </form>
          </div>
        </div>

        <div className={styles.footer}>
          <button 
            className={styles.deleteButton}
            onClick={handleDelete}
          >
            Удалить задачу
          </button>
          {isEditing && (
            <button 
              className={styles.saveButton}
              onClick={handleSave}
            >
              Сохранить
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskModal;