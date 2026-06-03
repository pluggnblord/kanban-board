import React, { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import Column from '../Column/Column';
import TaskModal from '../TaskModal/TaskModal';
import { COLUMNS } from '../../constants/mockData';
import styles from './Board.module.css';

const Board = ({
  tasks,
  wipLimits,
  currentUser,
  getFilteredTasks,
  isOverWipLimit,
  addTask,
  deleteTask,
  updateTask,
  assignUser,
  addComment,
  moveTask
}) => {
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedColumn, setSelectedColumn] = useState(null);
  const [activeTask, setActiveTask] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event) => {
    const { active } = event;
    const taskId = active.id;
    
    for (const [columnId, columnTasks] of Object.entries(tasks)) {
      const task = columnTasks.find(t => t.id === taskId);
      if (task) {
        setActiveTask(task);
        break;
      }
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const taskId = active.id;
    const targetColumnId = over.id;

    // Проверяем, не превышен ли лимит
    if (isOverWipLimit(targetColumnId)) {
      alert('Нельзя переместить задачу: превышен WIP лимит колонки');
      return;
    }

    // Находим исходную колонку
    for (const [sourceColumnId, columnTasks] of Object.entries(tasks)) {
      if (columnTasks.find(t => t.id === taskId)) {
        if (sourceColumnId !== targetColumnId) {
          moveTask(taskId, sourceColumnId, targetColumnId);
        }
        break;
      }
    }
  };

  const handleTaskClick = (task, columnId) => {
    setSelectedTask(task);
    setSelectedColumn(columnId);
  };

  const handleTaskUpdate = (updates) => {
    if (selectedTask && selectedColumn) {
      updateTask(selectedTask.id, selectedColumn, updates);
      setSelectedTask(prev => ({ ...prev, ...updates }));
    }
  };

  const handleTaskDelete = () => {
    if (selectedTask && selectedColumn) {
      deleteTask(selectedTask.id, selectedColumn);
      setSelectedTask(null);
      setSelectedColumn(null);
    }
  };

  const handleAssignUser = (userId) => {
    if (selectedTask && selectedColumn) {
      assignUser(selectedTask.id, selectedColumn, userId);
      setSelectedTask(prev => ({ ...prev, assignee: userId }));
    }
  };

  const handleAddComment = (commentText, userName) => {
    if (selectedTask && selectedColumn) {
      addComment(selectedTask.id, selectedColumn, commentText, userName);
      // Обновляем локальное состояние задачи в модальном окне
      const newComment = {
        id: `comment_${Date.now()}`,
        text: commentText,
        author: userName,
        createdAt: new Date().toISOString()
      };
      setSelectedTask(prev => ({
        ...prev,
        comments: [...prev.comments, newComment]
      }));
    }
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className={styles.board}>
          {Object.values(COLUMNS).map(column => {
            const columnTasks = getFilteredTasks(column.id);
            return (
              <Column
                key={column.id}
                column={column}
                tasks={columnTasks}
                wipLimit={wipLimits[column.id]}
                isOverLimit={isOverWipLimit(column.id)}
                onAddTask={(title, description) => addTask(column.id, title, description)}
                onDeleteTask={(taskId) => deleteTask(taskId, column.id)}
                onUpdateTask={(taskId, updates) => updateTask(taskId, column.id, updates)}
                onTaskClick={handleTaskClick}
              />
            );
          })}
        </div>

        <DragOverlay>
          {activeTask ? (
            <div className={styles.dragOverlay}>
              {activeTask.title}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {selectedTask && selectedColumn && (
        <TaskModal
          task={selectedTask}
          onClose={() => {
            setSelectedTask(null);
            setSelectedColumn(null);
          }}
          onUpdate={handleTaskUpdate}
          onDelete={handleTaskDelete}
          onAssign={handleAssignUser}
          onAddComment={handleAddComment}
          currentUser={currentUser}
        />
      )}
    </>
  );
};

export default Board;