import React from 'react';
import SearchBar from '../SearchBar/SearchBar';
import UserSwitcher from '../UserSwitcher/UserSwitcher';
import styles from './Header.module.css';

const Header = ({ 
  searchQuery, 
  onSearchChange, 
  currentUser, 
  onUserChange 
}) => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Kanban Доска</h1>
      <div className={styles.controls}>
        <SearchBar 
          value={searchQuery} 
          onChange={onSearchChange} 
        />
        <UserSwitcher 
          currentUser={currentUser} 
          onUserChange={onUserChange} 
        />
      </div>
    </header>
  );
};

export default Header;