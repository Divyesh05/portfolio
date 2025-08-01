import React, { useState } from 'react';
import { Edit2, Check, X } from 'lucide-react';

const EditableField = ({ 
  value, 
  onSave, 
  isEditMode, 
  type = 'text', 
  className = '', 
  placeholder = '',
  multiline = false,
  rows = 3
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);

  const handleEdit = () => {
    if (isEditMode) {
      setIsEditing(true);
      setEditValue(value);
    }
  };

  const handleSave = () => {
    onSave(editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(value);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !multiline) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (isEditing) {
    return (
      <div className="flex items-start space-x-2">
        {multiline ? (
          <textarea
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className={`flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none ${className}`}
            rows={rows}
            placeholder={placeholder}
            autoFocus
          />
        ) : (
          <input
            type={type}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className={`flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent ${className}`}
            placeholder={placeholder}
            autoFocus
          />
        )}
        <div className="flex space-x-1">
          <button
            onClick={handleSave}
            className="p-1 text-green-600 hover:text-green-700 hover:bg-green-50 rounded"
            title="Save"
          >
            <Check className="w-4 h-4" />
          </button>
          <button
            onClick={handleCancel}
            className="p-1 text-red-600 hover:text-red-700 hover:bg-red-50 rounded"
            title="Cancel"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative">
      <div className={className}>
        {multiline ? (
          <p className="whitespace-pre-wrap">{value}</p>
        ) : (
          <span>{value}</span>
        )}
      </div>
      {isEditMode && (
        <button
          onClick={handleEdit}
          className="absolute -top-1 -right-1 p-1 bg-white border border-gray-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-gray-50"
          title="Edit"
        >
          <Edit2 className="w-3 h-3 text-gray-600" />
        </button>
      )}
    </div>
  );
};

export default EditableField; 