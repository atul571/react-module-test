import React, { useState } from 'react';
import styles from './Sidebar.module.css';

const Sidebar = ({ groups, selectedGroupId, onSelectGroup, onOpenModal }) => {
  
  const getInitials = (name) => {
    if (!name) return "";
    const words = name.trim().split(" ");
    if (words.length === 1) {
        return words[0].substring(0, 2).toUpperCase();
    }
    return (words[0][0] + words[1][0]).toUpperCase();
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>
        <h1>Pocket Notes</h1>
      </div>
      <div className={styles.groupList}>
        {groups.map((group) => (
          <div
            key={group.id}
            className={`${styles.groupItem} ${
              selectedGroupId === group.id ? styles.selected : ''
            }`}
            onClick={() => onSelectGroup(group.id)}
          >
            <div
              className={styles.groupIcon}
              style={{ backgroundColor: group.color }}
            >
              {getInitials(group.name)}
            </div>
            <span className={styles.groupName}>{group.name}</span>
          </div>
        ))}
      </div>
      <button className={styles.addButton} onClick={onOpenModal}>
        +
      </button>
    </div>
  );
};

export default Sidebar;
