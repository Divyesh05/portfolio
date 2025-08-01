import React, { useState } from 'react';
import { Plus, X, Edit2, Save, Trash2 } from 'lucide-react';

const EditableEducation = ({ education, onSave, isEditMode, className = '' }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editEducation, setEditEducation] = useState([...education]);
  const [newEducation, setNewEducation] = useState({
    degree: '',
    institution: '',
    description: '',
    startDate: '',
    endDate: '',
    gpa: '',
    achievements: []
  });
  const [newAchievement, setNewAchievement] = useState('');

  const handleEdit = () => {
    if (isEditMode) {
      setIsEditing(true);
      setEditEducation([...education]);
    }
  };

  const handleSave = () => {
    onSave(editEducation);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditEducation([...education]);
    setIsEditing(false);
    setNewEducation({
      degree: '',
      institution: '',
      description: '',
      startDate: '',
      endDate: '',
      gpa: '',
      achievements: []
    });
  };

  const addEducation = () => {
    if (newEducation.degree && newEducation.institution) {
      setEditEducation([...editEducation, { ...newEducation }]);
      setNewEducation({
        degree: '',
        institution: '',
        description: '',
        startDate: '',
        endDate: '',
        gpa: '',
        achievements: []
      });
    }
  };

  const removeEducation = (index) => {
    setEditEducation(editEducation.filter((_, i) => i !== index));
  };

  const updateEducation = (index, field, value) => {
    const updated = [...editEducation];
    updated[index] = { ...updated[index], [field]: value };
    setEditEducation(updated);
  };

  const addAchievementToEducation = (eduIndex) => {
    if (newAchievement.trim() && !editEducation[eduIndex].achievements.includes(newAchievement.trim())) {
      const updated = [...editEducation];
      updated[eduIndex].achievements = [...updated[eduIndex].achievements, newAchievement.trim()];
      setEditEducation(updated);
      setNewAchievement('');
    }
  };

  const removeAchievementFromEducation = (eduIndex, achievementIndex) => {
    const updated = [...editEducation];
    updated[eduIndex].achievements = updated[eduIndex].achievements.filter((_, i) => i !== achievementIndex);
    setEditEducation(updated);
  };

  if (isEditing) {
    return (
      <div className="space-y-6">
        {/* Existing Education Items */}
        {editEducation.map((edu, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-6 border">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Education #{index + 1}</h3>
              <button
                onClick={() => removeEducation(index)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                placeholder="Degree (e.g., Bachelor of Computer Science)"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                placeholder="Institution Name"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <input
                type="text"
                value={edu.startDate}
                onChange={(e) => updateEducation(index, 'startDate', e.target.value)}
                placeholder="Start Date (e.g., 2016)"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                value={edu.endDate}
                onChange={(e) => updateEducation(index, 'endDate', e.target.value)}
                placeholder="End Date (e.g., 2020)"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                value={edu.gpa}
                onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                placeholder="GPA (e.g., 3.8/4.0)"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <textarea
              value={edu.description}
              onChange={(e) => updateEducation(index, 'description', e.target.value)}
              placeholder="Description of your studies, major projects, etc..."
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
            />
            
            {/* Achievements for this education */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Achievements:</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {edu.achievements?.map((achievement, achievementIndex) => (
                  <span
                    key={achievementIndex}
                    className="flex items-center px-2 py-1 bg-green-100 text-green-800 rounded text-sm"
                  >
                    {achievement}
                    <button
                      onClick={() => removeAchievementFromEducation(index, achievementIndex)}
                      className="ml-1 text-green-600 hover:text-green-800"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newAchievement}
                  onChange={(e) => setNewAchievement(e.target.value)}
                  placeholder="Add achievement..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addAchievementToEducation(index);
                    }
                  }}
                />
                <button
                  onClick={() => addAchievementToEducation(index)}
                  disabled={!newAchievement.trim()}
                  className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {/* Add New Education */}
        <div className="bg-green-50 rounded-lg p-6 border-2 border-dashed border-green-300">
          <h3 className="text-lg font-semibold text-green-900 mb-4">Add New Education</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              value={newEducation.degree}
              onChange={(e) => setNewEducation({...newEducation, degree: e.target.value})}
              placeholder="Degree (e.g., Bachelor of Computer Science)"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              value={newEducation.institution}
              onChange={(e) => setNewEducation({...newEducation, institution: e.target.value})}
              placeholder="Institution Name"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input
              type="text"
              value={newEducation.startDate}
              onChange={(e) => setNewEducation({...newEducation, startDate: e.target.value})}
              placeholder="Start Date (e.g., 2016)"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              value={newEducation.endDate}
              onChange={(e) => setNewEducation({...newEducation, endDate: e.target.value})}
              placeholder="End Date (e.g., 2020)"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              value={newEducation.gpa}
              onChange={(e) => setNewEducation({...newEducation, gpa: e.target.value})}
              placeholder="GPA (e.g., 3.8/4.0)"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <textarea
            value={newEducation.description}
            onChange={(e) => setNewEducation({...newEducation, description: e.target.value})}
            placeholder="Description of your studies, major projects, etc..."
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
          />
          
          <button
            onClick={addEducation}
            disabled={!newEducation.degree || !newEducation.institution}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4 inline mr-2" />
            Add Education
          </button>
        </div>
        
        {/* Save/Cancel Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            <Save className="w-4 h-4 inline mr-2" />
            Save Education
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
        {education.length > 0 ? (
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="relative">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                  </div>
                  
                  <div className="flex-1 bg-gray-50 rounded-lg p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-900">
                        {edu.degree}
                      </h3>
                      <div className="flex items-center text-sm text-gray-500 mt-2 md:mt-0">
                        <span>{edu.startDate} - {edu.endDate}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center text-gray-600 mb-4">
                      <span className="font-medium">{edu.institution}</span>
                    </div>
                    
                    <p className="text-gray-700 leading-relaxed mb-4">
                      {edu.description}
                    </p>
                    
                    {edu.gpa && (
                      <div className="flex items-center text-sm text-gray-600 mb-4">
                        <span className="font-medium">GPA: {edu.gpa}</span>
                      </div>
                    )}
                    
                    {edu.achievements && edu.achievements.length > 0 && (
                      <div className="mt-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Achievements:</h4>
                        <div className="flex flex-wrap gap-2">
                          {edu.achievements.map((achievement, achievementIndex) => (
                            <span
                              key={achievementIndex}
                              className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium"
                            >
                              {achievement}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Education Data Available
            </h3>
            <p className="text-gray-600">
              Add your educational background to showcase your academic achievements.
            </p>
          </div>
        )}
      </div>
      {isEditMode && (
        <button
          onClick={handleEdit}
          className="absolute -top-2 -right-2 p-2 bg-white border border-gray-300 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-gray-50"
          title="Edit Education"
        >
          <Edit2 className="w-4 h-4 text-gray-600" />
        </button>
      )}
    </div>
  );
};

export default EditableEducation; 