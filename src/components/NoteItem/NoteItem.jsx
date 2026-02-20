import React from 'react';
import styles from './NoteItem.module.css';

const NoteItem = ({ note }) => {
    return (
        <div className={styles.noteItem}>
            <p className={styles.content}>{note.content}</p>
            <div className={styles.metadata}>
                <span>{note.date}</span>
                <span className={styles.dot}> • </span>
                <span>{note.time}</span>
            </div>
        </div>
    );
};

export default NoteItem;
