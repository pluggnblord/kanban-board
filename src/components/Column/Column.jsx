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
  onTaskClick
}) => {
  const [showWipModal, setShowWipModal] = useState(false);
  
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const taskIds = tasks.map(task => task.id);

  return (
    <div
      ref={setNodeRef}
      className={`${styles.column} ${isOver ? styles.dragOver : ''} ${isOverLimit ? styles.overLimit : ''}`}
    >
      <div className={styles.header}>
        <h2 className={styles.title}>
          {column.title}
          <span className={styles.taskCount}>
            ({tasks.length}{wipLimit !== Infinity ? `/${wipLimit}` : ''})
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
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDeleteTask}
              onUpdate={(updates) => onUpdateTask(task.id, updates)}
              onClick={() => onTaskClick(task, column.id)}
            />
          ))}
        </SortableContext>
      </div>

      {column.id === 'backlog' && !isOverLimit && (
        <AddTaskForm onAdd={(title, description) => onAddTask(title, description)} />
      )}

      {showWipModal && (
        <WipLimitModal
          columnId={column.id}
          currentLimit={wipLimit}
          onUpdate={(colId, limit) => {
            // Будет обработано в родительском компоненте
          }}
          onClose={() => setShowWipModal(false)}
        />
      )}
    </div>
  );
};

export default Column;