import { useBoard } from './hooks/useBoard';
import Header from './components/Header/Header';
import Board from './components/Board/Board';
import styles from './App.module.css';

function App() {
  const {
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
  } = useBoard();

  return (
    <div className={styles.app}>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currentUser={currentUser}
        onUserChange={setCurrentUser}
      />
      <Board
        tasks={tasks}
        wipLimits={wipLimits}
        currentUser={currentUser}
        getFilteredTasks={getFilteredTasks}
        isOverWipLimit={isOverWipLimit}
        addTask={addTask}
        deleteTask={deleteTask}
        updateTask={updateTask}
        assignUser={assignUser}
        addComment={addComment}
        moveTask={moveTask}
        reorderTasks={reorderTasks}
        updateWipLimit={updateWipLimit}
      />
    </div>
  );
}

export default App;