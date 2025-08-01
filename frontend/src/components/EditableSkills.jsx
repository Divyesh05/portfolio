import React, { useState } from 'react';
import { Plus, X, Edit2 } from 'lucide-react';

const EditableSkills = ({ skills, onSave, isEditMode, className = '' }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editSkills, setEditSkills] = useState([...skills]);
  const [newSkill, setNewSkill] = useState('');

  const handleEdit = () => {
    if (isEditMode) {
      setIsEditing(true);
      setEditSkills([...skills]);
    }
  };

  const handleSave = () => {
    onSave(editSkills);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditSkills([...skills]);
    setIsEditing(false);
    setNewSkill('');
  };

  const addSkill = () => {
    if (newSkill.trim() && !editSkills.includes(newSkill.trim())) {
      setEditSkills([...editSkills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (index) => {
    setEditSkills(editSkills.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (isEditing) {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {editSkills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
            >
              <span>{skill}</span>
              <button
                onClick={() => removeSkill(index)}
                className="ml-1 text-blue-600 hover:text-blue-800"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
        
        <div className="flex space-x-2">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add new skill..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={addSkill}
            disabled={!newSkill.trim()}
            className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Save Skills
          </button>
          <button
            onClick={handleCancel}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative">
      <div className={className}>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
      {isEditMode && (
        <button
          onClick={handleEdit}
          className="absolute -top-2 -right-2 p-2 bg-white border border-gray-300 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-gray-50"
          title="Edit Skills"
        >
          <Edit2 className="w-4 h-4 text-gray-600" />
        </button>
      )}
    </div>
  );
};

export default EditableSkills; 