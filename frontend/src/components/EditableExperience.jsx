import React, { useState } from 'react';
import { Plus, X, Edit2, Save, Trash2 } from 'lucide-react';

const EditableExperience = ({ experience, onSave, isEditMode, className = '' }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editExperience, setEditExperience] = useState([...experience]);
  const [newExperience, setNewExperience] = useState({
    title: '',
    company: '',
    description: '',
    startDate: '',
    endDate: '',
    skills: []
  });
  const [newSkill, setNewSkill] = useState('');

  const handleEdit = () => {
    if (isEditMode) {
      setIsEditing(true);
      setEditExperience([...experience]);
    }
  };

  const handleSave = () => {
    onSave(editExperience);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditExperience([...experience]);
    setIsEditing(false);
    setNewExperience({
      title: '',
      company: '',
      description: '',
      startDate: '',
      endDate: '',
      skills: []
    });
  };

  const addExperience = () => {
    if (newExperience.title && newExperience.company) {
      setEditExperience([...editExperience, { ...newExperience }]);
      setNewExperience({
        title: '',
        company: '',
        description: '',
        startDate: '',
        endDate: '',
        skills: []
      });
    }
  };

  const removeExperience = (index) => {
    setEditExperience(editExperience.filter((_, i) => i !== index));
  };

  const updateExperience = (index, field, value) => {
    const updated = [...editExperience];
    updated[index] = { ...updated[index], [field]: value };
    setEditExperience(updated);
  };

  const addSkillToExperience = (expIndex) => {
    if (newSkill.trim() && !editExperience[expIndex].skills.includes(newSkill.trim())) {
      const updated = [...editExperience];
      updated[expIndex].skills = [...updated[expIndex].skills, newSkill.trim()];
      setEditExperience(updated);
      setNewSkill('');
    }
  };

  const removeSkillFromExperience = (expIndex, skillIndex) => {
    const updated = [...editExperience];
    updated[expIndex].skills = updated[expIndex].skills.filter((_, i) => i !== skillIndex);
    setEditExperience(updated);
  };

  if (isEditing) {
    return (
      <div className="space-y-6">
        {/* Existing Experience Items */}
        {editExperience.map((exp, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-6 border">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Experience #{index + 1}</h3>
              <button
                onClick={() => removeExperience(index)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                value={exp.title}
                onChange={(e) => updateExperience(index, 'title', e.target.value)}
                placeholder="Job Title"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                value={exp.company}
                onChange={(e) => updateExperience(index, 'company', e.target.value)}
                placeholder="Company"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                value={exp.startDate}
                onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
                placeholder="Start Date (e.g., Jan 2020)"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                value={exp.endDate}
                onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
                placeholder="End Date (e.g., Present)"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <textarea
              value={exp.description}
              onChange={(e) => updateExperience(index, 'description', e.target.value)}
              placeholder="Job description and responsibilities..."
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
            />
            
            {/* Skills for this experience */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Skills Used:</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {exp.skills?.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm"
                  >
                    {skill}
                    <button
                      onClick={() => removeSkillFromExperience(index, skillIndex)}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add skill..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addSkillToExperience(index);
                    }
                  }}
                />
                <button
                  onClick={() => addSkillToExperience(index)}
                  disabled={!newSkill.trim()}
                  className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {/* Add New Experience */}
        <div className="bg-blue-50 rounded-lg p-6 border-2 border-dashed border-blue-300">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Add New Experience</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              value={newExperience.title}
              onChange={(e) => setNewExperience({...newExperience, title: e.target.value})}
              placeholder="Job Title"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              value={newExperience.company}
              onChange={(e) => setNewExperience({...newExperience, company: e.target.value})}
              placeholder="Company"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              value={newExperience.startDate}
              onChange={(e) => setNewExperience({...newExperience, startDate: e.target.value})}
              placeholder="Start Date (e.g., Jan 2020)"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              value={newExperience.endDate}
              onChange={(e) => setNewExperience({...newExperience, endDate: e.target.value})}
              placeholder="End Date (e.g., Present)"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <textarea
            value={newExperience.description}
            onChange={(e) => setNewExperience({...newExperience, description: e.target.value})}
            placeholder="Job description and responsibilities..."
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
          />
          
          <button
            onClick={addExperience}
            disabled={!newExperience.title || !newExperience.company}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4 inline mr-2" />
            Add Experience
          </button>
        </div>
        
        {/* Save/Cancel Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            <Save className="w-4 h-4 inline mr-2" />
            Save Experience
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
        {experience.length > 0 ? (
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div key={index} className="relative">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                    </svg>
                  </div>
                  
                  <div className="flex-1 bg-gray-50 rounded-lg p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-900">
                        {exp.title}
                      </h3>
                      <div className="flex items-center text-sm text-gray-500 mt-2 md:mt-0">
                        <span>{exp.startDate} - {exp.endDate}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center text-gray-600 mb-4">
                      <span className="font-medium">{exp.company}</span>
                    </div>
                    
                    <p className="text-gray-700 leading-relaxed">
                      {exp.description}
                    </p>
                    
                    {exp.skills && exp.skills.length > 0 && (
                      <div className="mt-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Technologies Used:</h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium"
                            >
                              {skill}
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Experience Data Available
            </h3>
            <p className="text-gray-600">
              Add your work experience to showcase your professional journey.
            </p>
          </div>
        )}
      </div>
      {isEditMode && (
        <button
          onClick={handleEdit}
          className="absolute -top-2 -right-2 p-2 bg-white border border-gray-300 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-gray-50"
          title="Edit Experience"
        >
          <Edit2 className="w-4 h-4 text-gray-600" />
        </button>
      )}
    </div>
  );
};

export default EditableExperience; 