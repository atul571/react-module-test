import React, { useState, useRef, useEffect } from 'react';
import styles from './CreateGroupModal.module.css';

const CreateGroupModal = ({ isOpen, onClose, onCreateGroup, existingGroups }) => {
    const [groupName, setGroupName] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const modalRef = useRef(null);

    const colors = [
        '#B38BFA', '#FF79F2', '#43E6FC',
        '#F19576', '#0047FF', '#6691FF'
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                onClose();
                resetForm();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    const handleSubmit = () => {
        if (!groupName.trim()) {
            alert("Please enter a group name");
            return;
        }

        const isDuplicate = existingGroups.some(
            g => g.name.toLowerCase() === groupName.trim().toLowerCase()
        );

        if (isDuplicate) {
            alert("Group name already exists!");
            return;
        }

        if (!selectedColor) {
            alert("Please select a color");
            return;
        }

        onCreateGroup(groupName, selectedColor);
        resetForm();
    };

    const resetForm = () => {
        setGroupName('');
        setSelectedColor('');
    };

    if (!isOpen) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.modal} ref={modalRef}>
                <h2>Create New group</h2>
                <div className={styles.inputGroup}>
                    <label>Group Name</label>
                    <input
                        type="text"
                        placeholder="Enter group name"
                        value={groupName}
                        onChange={(e) => setGroupName(e.target.value)}
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label>Choose colour</label>
                    <div className={styles.colorOptions}>
                        {colors.map((color) => (
                            <div
                                key={color}
                                className={`${styles.colorCircle} ${selectedColor === color ? styles.selected : ''}`}
                                style={{ backgroundColor: color }}
                                onClick={() => setSelectedColor(color)}
                            />
                        ))}
                    </div>
                </div>
                <div className={styles.buttonGroup}>
                    <button className={styles.createButton} onClick={handleSubmit}>Create</button>
                </div>
            </div>
        </div>
    );
};

export default CreateGroupModal;
