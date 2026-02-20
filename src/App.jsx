import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import NoteArea from './components/NoteArea/NoteArea';
import CreateGroupModal from './components/CreateGroupModal/CreateGroupModal';
import './App.css';

function App() {
  // Load from local storage on mount via lazy initialization
  const [groups, setGroups] = useState(() => {
    const savedGroups = localStorage.getItem('groups');
    return savedGroups ? JSON.parse(savedGroups) : [];
  });

  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('notes');
    return savedNotes ? JSON.parse(savedNotes) : {};
  });

  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Resize listener
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Save to local storage whenever groups or notes change
  useEffect(() => {
    localStorage.setItem('groups', JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const handleCreateGroup = (name, color) => {
    const newGroup = {
      id: Date.now().toString(),
      name,
      color,
    };
    /* Duplicate check moved to Modal for better UX (prevent closing needed) */

    setGroups([...groups, newGroup]);
    setNotes({ ...notes, [newGroup.id]: [] }); // Initialize empty notes for group
    setIsModalOpen(false);
  };

  const handleAddNote = (content) => {
    if (!selectedGroupId) return;

    const navDate = new Date();
    const newNote = {
      id: Date.now().toString(),
      content,
      // Format: "9 Mar 2023"
      date: navDate.toLocaleDateString('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric'
      }),
      // Format: "10:10 AM"
      time: navDate.toLocaleTimeString('en-US', {
        hour: 'numeric', minute: 'numeric', hour12: true
      }),
    };

    const currentNotes = notes[selectedGroupId] || [];
    const updatedNotes = {
      ...notes,
      [selectedGroupId]: [...currentNotes, newNote],
    };
    setNotes(updatedNotes);
  };

  const handleSelectGroup = (id) => {
    setSelectedGroupId(id);
  };

  const selectedGroup = groups.find(g => g.id === selectedGroupId);
  const groupNotes = selectedGroupId ? (notes[selectedGroupId] || []) : [];

  return (
    <div className="app-container">
      {/* Sidebar logic */}
      {(!isMobile || (isMobile && !selectedGroupId)) && (
        <Sidebar
          groups={groups}
          selectedGroupId={selectedGroupId}
          onSelectGroup={handleSelectGroup}
          onOpenModal={() => setIsModalOpen(true)}
        />
      )}

      {/* NoteArea logic */}
      {/* On desktop: always show NoteArea (which handles empty state internally if no group selected) */}
      {/* On mobile: only show if group selected */}

      {(!isMobile) && (
        <NoteArea
          group={selectedGroup}
          notes={groupNotes}
          onAddNote={handleAddNote}
          // Back button hidden via CSS on desktop, but function passed just in case
          onBack={() => setSelectedGroupId(null)}
        />
      )}

      {(isMobile && selectedGroupId) && (
        <NoteArea
          group={selectedGroup}
          notes={groupNotes}
          onAddNote={handleAddNote}
          onBack={() => setSelectedGroupId(null)}
        />
      )}

      <CreateGroupModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreateGroup={handleCreateGroup}
        existingGroups={groups}
      />
    </div>
  );
}

export default App;
