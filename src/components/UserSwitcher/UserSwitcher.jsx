import React, { useState } from 'react';
import { USERS } from '../../constants/mockData';
import styles from './UserSwitcher.module.css';

const UserSwitcher = ({ currentUser, onUserChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedUser = USERS.find(u => u.id === currentUser);

  return (
    <div className={styles.userSwitcher}>
      <button 
        className={styles.currentUser}
        onClick={() => setIsOpen(!isOpen)}
        style={{ backgroundColor: selectedUser?.color || '#ccc' }}
      >
        {selectedUser ? selectedUser.initials : '👤'}
      </button>
      
      {isOpen && (
        <div className={styles.dropdown}>
          <div className={styles.dropdownHeader}>
            Выберите пользователя
          </div>
          {USERS.map(user => (
            <button
              key={user.id}
              className={`${styles.userOption} ${currentUser === user.id ? styles.active : ''}`}
              onClick={() => {
                onUserChange(user.id);
                setIsOpen(false);
              }}
            >
              <span 
                className={styles.avatar}
                style={{ backgroundColor: user.color }}
              >
                {user.initials}
              </span>
              <span className={styles.userName}>{user.name}</span>
            </button>
          ))}
          {currentUser && (
            <button
              className={styles.logoutButton}
              onClick={() => {
                onUserChange(null);
                setIsOpen(false);
              }}
            >
              Выйти
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default UserSwitcher;