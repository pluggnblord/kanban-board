import { useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { INITIAL_TASKS } from '../constants/mockData';

export const useBoard = () => {
  const [tasks, setTasks] = useLocalStorage('kanban-board-tasks', INITIAL_TASKS);
  const [wipLimits, setWipLimits] = useLocalStorage('kanban-board-wip-limits', {
    backlog: Infinity,
    ready: 5,
    inProgress: 3,
    finished: Infinity
  });
  const [currentUser, setCurrentUser] = useLocalStorage('kanban-current-user', null);
  const [searchQuery, setSearchQuery] = useState('');

  const addTask = useCallback((columnId, title, description) => {
    if (!title || title.trim().length < 3) {
      return false;
    }

    const newTask = {
      id: `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: title.trim(),
      description: description || '',
      assignee: null,
      comments: [],
      createdAt: new Date().toISOString()
    };

    setTasks(prev => ({
      ...prev,
      [columnId]: [...prev[columnId], newTask]
    }));

    return true;
  }, [setTasks]);

  const moveTask = useCallback((taskId, sourceColumn, targetColumn) => {
    if (sourceColumn === targetColumn) return;

    setTasks(prev => {
      const taskToMove = prev[sourceColumn].find(task => task.id === taskId);
      if (!taskToMove) return prev;

      return {
        ...prev,
        [sourceColumn]: prev[sourceColumn].filter(task => task.id !== taskId),
        [targetColumn]: [...prev[targetColumn], taskToMove]
      };
    });
  }, [setTasks]);

  const deleteTask = useCallback((taskId, columnId) => {
    setTasks(prev => ({
      ...prev,
      [columnId]: prev[columnId].filter(task => task.id !== taskId)
    }));
  }, [setTasks]);

  const updateTask = useCallback((taskId, columnId, updates) => {
    setTasks(prev => ({
      ...prev,
      [columnId]: prev[columnId].map(task =>
        task.id === taskId ? { ...task, ...updates } : task
      )
    }));
  }, [setTasks]);

  const assignUser = useCallback((taskId, columnId, userId) => {
    updateTask(taskId, columnId, { assignee: userId });
  }, [updateTask]);

  const addComment = useCallback((taskId, columnId, commentText, userName) => {
    if (!commentText.trim()) return;

    const newComment = {
      id: `comment_${Date.now()}`,
      text: commentText.trim(),
      author: userName || 'Аноним',
      createdAt: new Date().toISOString()
    };

    setTasks(prev => ({
      ...prev,
      [columnId]: prev[columnId].map(task =>
        task.id === taskId
          ? { ...task, comments: [...task.comments, newComment] }
          : task
      )
    }));
  }, [setTasks]);

const updateWipLimit = useCallback((columnId, limit) => {
  setWipLimits(prev => {
    const newLimit = limit === '' || limit === null || limit === undefined 
      ? Infinity 
      : Math.max(0, parseInt(limit) || Infinity);
    
    console.log('Updating WIP limit:', columnId, newLimit); // Для отладки
    
    return {
      ...prev,
      [columnId]: newLimit
    };
  });
}, [setWipLimits]);

  const getFilteredTasks = useCallback((columnId) => {
    if (!searchQuery.trim()) {
      return tasks[columnId];
    }

    const query = searchQuery.toLowerCase();
    return tasks[columnId].filter(task =>
      task.title.toLowerCase().includes(query) ||
      task.description.toLowerCase().includes(query)
    );
  }, [tasks, searchQuery]);

  const isOverWipLimit = useCallback((columnId) => {
    const limit = wipLimits[columnId];
    if (limit === Infinity) return false;
    return tasks[columnId].length >= limit;
  }, [tasks, wipLimits]);

  // В src/hooks/useBoard.js добавьте после moveTask:

// Переупорядочивание задач внутри колонки
const reorderTasks = useCallback((columnId, newTasks) => {
  setTasks(prev => ({
    ...prev,
    [columnId]: newTasks
  }));
}, [setTasks]);


  return {
    tasks,
    wipLimits,
    currentUser,
    searchQuery,
    setCurrentUser,
    setSearchQuery,
    addTask,
    moveTask,
    deleteTask,
    updateTask,
    assignUser,
    addComment,
    updateWipLimit,
    getFilteredTasks,
    isOverWipLimit,
    reorderTasks,
  };
};