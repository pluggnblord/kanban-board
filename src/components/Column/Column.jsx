// src/components/Column/Column.jsx
import React, { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import TaskCard from '../TaskCard/TaskCard';
import AddTaskForm from '../AddTaskForm/AddTaskForm';
import WipLimitModal from '../WipLimitModal/WipLimitModal';
import styles from './Column.module.css';

const Column = ({
  column,
  tasks,
  wipLimit,
  isOverLimit,
  onAddTask,
  onDeleteTask,
  onUpdateTask,
  onTaskClick,
  onUpdateWipLimit  // Добавляем новый пропс
}) => {
  const [showWipModal, setShowWipModal] = useState(false);
  
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: {
      type: 'column',
      columnId: column.id
    }
  });

  const taskIds = tasks.map(task => task.id);

  // Функция для отображения WIP лимита
  const formatWipLimit = (limit) => {
    if (limit === Infinity || limit === null || limit === undefined) {
      return '∞';
    }
    return limit;
  };

  return (
    <div
      ref={setNodeRef}
      className={`${styles.column} ${isOver ? styles.dragOver : ''} ${isOverLimit ? styles.overLimit : ''}`}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>
          {column.title}
          <span className={styles.taskCount}>
            ({tasks.length}/{formatWipLimit(wipLimit)})
          </span>
        </h2>
        <button
          className={styles.wipButton}
          onClick={() => setShowWipModal(true)}
          title="Настроить WIP лимит"
        >
          ⚙️
        </button>
      </div>

      {isOverLimit && (
        <div className={styles.limitWarning}>
          ⚠️ Превышен WIP лимит!
        </div>
      )}

      <div className={styles.taskList}>
        <SortableContext 
          items={taskIds} 
          strategy={verticalListSortingStrategy}
        >
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              columnId={column.id}
              onDelete={() => onDeleteTask(task.id)}
              onUpdate={(updates) => onUpdateTask(task.id, updates)}
              onClick={() => onTaskClick(task, column.id)}
            />
          ))}
        </SortableContext>
      </div>

      {column.id === 'backlog' && !isOverLimit && (
        <AddTaskForm onAdd={onAddTask} />
      )}

      {showWipModal && (
        <WipLimitModal
          columnId={column.id}
          currentLimit={wipLimit}
          onUpdate={onUpdateWipLimit}  // Используем переданную функцию
          onClose={() => setShowWipModal(false)}
        />
      )}
    </div>
  );
};

export default Column;