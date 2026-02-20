import React, { useState, useEffect } from 'react';
import styles from './NoteArea.module.css';
import NoteItem from '../NoteItem/NoteItem'; // Path needs to be correct: ../NoteItem/NoteItem

const NoteArea = ({ group, notes, onAddNote, onBack }) => {
    const [noteText, setNoteText] = useState('');

    const handleSend = () => {
        if (noteText.trim()) {
            onAddNote(noteText);
            setNoteText('');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    if (!group) {
        return (
            <div className={styles.emptyState}>
                <div className={styles.emptyContent}>
                    <img src="/pocket-notes-svg.svg" alt="Pocket Notes" className={styles.heroImage} />
                    <h1>Pocket Notes</h1>
                    <p>Send and receive messages without keeping your phone online.<br />Use Pocket Notes on up to 4 linked devices and 1 mobile phone</p>
                </div>
                <div className={styles.encryptionInfo}>
                    <span className={styles.lockIcon}>🔒</span> end-to-end encrypted
                </div>
            </div>
        );
    }

    const getInitials = (name) => {
        if (!name) return "";
        const words = name.trim().split(" ");
        if (words.length === 1) {
            return words[0].substring(0, 2).toUpperCase();
        }
        return (words[0][0] + words[1][0]).toUpperCase();
    };

    return (
        <div className={styles.noteArea}>
            <header className={styles.header}>
                <button className={styles.backButton} onClick={onBack}>←</button>
                <div className={styles.groupIcon} style={{ backgroundColor: group.color }}>
                    {getInitials(group.name)}
                </div>
                <h2 className={styles.groupName}>{group.name}</h2>
            </header>

            <div className={styles.notesList}>
                {notes.map((note) => (
                    <NoteItem key={note.id} note={note} />
                ))}
            </div>

            <div className={styles.inputArea}>
                <div className={styles.inputWrapper}>
                    <textarea
                        placeholder="Enter your text here..........."
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <button
                        className={styles.sendButton}
                        onClick={handleSend}
                        disabled={!noteText.trim()}
                        style={{ color: noteText.trim() ? '#001F8B' : '#ABABAB' }}
                    >
                        ➤
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NoteArea;
