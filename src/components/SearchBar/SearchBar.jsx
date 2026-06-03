import React from 'react';
import styles from './SearchBar.module.css';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className={styles.searchBar}>
      <input
        type="text"
        placeholder="Поиск задач..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.input}
      />
      {value && (
        <button 
          className={styles.clearButton}
          onClick={() => onChange('')}
        >
          X
        </button>
      )}
    </div>
  );
};

export default SearchBar;