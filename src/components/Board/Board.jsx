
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
  arrayMove,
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
  moveTask,
  reorderTasks,
  updateWipLimit,
}) => {
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedColumn, setSelectedColumn] = useState(null);
  const [activeTask, setActiveTask] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, 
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
        setActiveTask({ ...task, sourceColumnId: columnId });
        break;
      }
    }
  };

  const handleDragOver = (event) => {
    const { active, over } = event;
    
    if (!over) return;
    
    const activeId = active.id;
    const overId = over.id;
    
    const activeColumnId = findColumnOfTask(activeId);
    const overColumnId = findColumnOfTask(overId) || overId;
    
    if (activeColumnId !== overColumnId) {
      moveTask(activeId, activeColumnId, overColumnId);
    }
  };

  const findColumnOfTask = (taskId) => {
    for (const [columnId, columnTasks] of Object.entries(tasks)) {
      if (columnTasks.some(task => task.id === taskId)) {
        return columnId;
      }
    }
    return null;
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;
    
    const activeColumnId = findColumnOfTask(activeId);
    const overColumnId = findColumnOfTask(overId) || overId;
    
    if (activeColumnId !== overColumnId && isOverWipLimit(overColumnId)) {
      alert('Нельзя переместить задачу: превышен WIP лимит колонки');
      moveTask(activeId, overColumnId, activeColumnId);
      return;
    }
    
    if (activeColumnId === overColumnId) {
      const columnTasks = tasks[activeColumnId];
      const oldIndex = columnTasks.findIndex(t => t.id === activeId);
      const newIndex = columnTasks.findIndex(t => t.id === overId);
      
      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        const newTasks = arrayMove(columnTasks, oldIndex, newIndex);
        reorderTasks(activeColumnId, newTasks);
      }
    }
  };

  const updateTaskOrder = (columnId, newTasks) => {
  
    const { setTasks } = require('../../hooks/useBoard');
  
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
        onDragOver={handleDragOver}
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
                onUpdateWipLimit={updateWipLimit}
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