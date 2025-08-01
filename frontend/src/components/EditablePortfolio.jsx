import React, { useState } from 'react';
import { Plus, X, Edit2, Save, Trash2 } from 'lucide-react';

const EditablePortfolio = ({ portfolio, onSave, isEditMode, className = '' }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editPortfolio, setEditPortfolio] = useState([...portfolio]);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    domain: '',
    applicationType: '',
    technologies: [],
    liveUrl: '',
    githubUrl: '',
    imageUrl: ''
  });
  const [newTechnology, setNewTechnology] = useState('');

  const applicationTypes = [
    'Web Application',
    'Mobile Application',
    'Desktop Application',
    'API/Backend',
    'Database',
    'DevOps/Tools',
    'Other'
  ];

  const domains = [
    'E-commerce',
    'Healthcare',
    'Education',
    'Finance',
    'Entertainment',
    'Social Media',
    'Productivity',
    'Gaming',
    'IoT',
    'AI/ML',
    'Blockchain',
    'Other'
  ];

  const handleEdit = () => {
    if (isEditMode) {
      setIsEditing(true);
      setEditPortfolio([...portfolio]);
    }
  };

  const handleSave = () => {
    onSave(editPortfolio);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditPortfolio([...portfolio]);
    setIsEditing(false);
    setNewProject({
      title: '',
      description: '',
      domain: '',
      applicationType: '',
      technologies: [],
      liveUrl: '',
      githubUrl: '',
      imageUrl: ''
    });
  };

  const addProject = () => {
    if (newProject.title && newProject.description) {
      setEditPortfolio([...editPortfolio, { ...newProject }]);
      setNewProject({
        title: '',
        description: '',
        domain: '',
        applicationType: '',
        technologies: [],
        liveUrl: '',
        githubUrl: '',
        imageUrl: ''
      });
    }
  };

  const removeProject = (index) => {
    setEditPortfolio(editPortfolio.filter((_, i) => i !== index));
  };

  const updateProject = (index, field, value) => {
    const updated = [...editPortfolio];
    updated[index] = { ...updated[index], [field]: value };
    setEditPortfolio(updated);
  };

  const addTechnologyToProject = (projectIndex) => {
    if (newTechnology.trim() && !editPortfolio[projectIndex].technologies.includes(newTechnology.trim())) {
      const updated = [...editPortfolio];
      updated[projectIndex].technologies = [...updated[projectIndex].technologies, newTechnology.trim()];
      setEditPortfolio(updated);
      setNewTechnology('');
    }
  };

  const removeTechnologyFromProject = (projectIndex, techIndex) => {
    const updated = [...editPortfolio];
    updated[projectIndex].technologies = updated[projectIndex].technologies.filter((_, i) => i !== techIndex);
    setEditPortfolio(updated);
  };

  if (isEditing) {
    return (
      <div className="space-y-6">
        {/* Existing Projects */}
        {editPortfolio.map((project, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-6 border">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Project #{index + 1}</h3>
              <button
                onClick={() => removeProject(index)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                value={project.title}
                onChange={(e) => updateProject(index, 'title', e.target.value)}
                placeholder="Project Title"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select
                value={project.applicationType}
                onChange={(e) => updateProject(index, 'applicationType', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Application Type</option>
                {applicationTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <select
                value={project.domain}
                onChange={(e) => updateProject(index, 'domain', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Domain</option>
                {domains.map(domain => (
                  <option key={domain} value={domain}>{domain}</option>
                ))}
              </select>
              <input
                type="text"
                value={project.imageUrl}
                onChange={(e) => updateProject(index, 'imageUrl', e.target.value)}
                placeholder="Image URL (optional)"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <textarea
              value={project.description}
              onChange={(e) => updateProject(index, 'description', e.target.value)}
              placeholder="Project description..."
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="url"
                value={project.liveUrl}
                onChange={(e) => updateProject(index, 'liveUrl', e.target.value)}
                placeholder="Live Demo URL"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="url"
                value={project.githubUrl}
                onChange={(e) => updateProject(index, 'githubUrl', e.target.value)}
                placeholder="GitHub Repository URL"
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            {/* Technologies for this project */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Technologies Used:</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {project.technologies?.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="flex items-center px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm"
                  >
                    {tech}
                    <button
                      onClick={() => removeTechnologyFromProject(index, techIndex)}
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
                  value={newTechnology}
                  onChange={(e) => setNewTechnology(e.target.value)}
                  placeholder="Add technology..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addTechnologyToProject(index);
                    }
                  }}
                />
                <button
                  onClick={() => addTechnologyToProject(index)}
                  disabled={!newTechnology.trim()}
                  className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {/* Add New Project */}
        <div className="bg-purple-50 rounded-lg p-6 border-2 border-dashed border-purple-300">
          <h3 className="text-lg font-semibold text-purple-900 mb-4">Add New Project</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              value={newProject.title}
              onChange={(e) => setNewProject({...newProject, title: e.target.value})}
              placeholder="Project Title"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={newProject.applicationType}
              onChange={(e) => setNewProject({...newProject, applicationType: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Application Type</option>
              {applicationTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <select
              value={newProject.domain}
              onChange={(e) => setNewProject({...newProject, domain: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Domain</option>
              {domains.map(domain => (
                <option key={domain} value={domain}>{domain}</option>
              ))}
            </select>
            <input
              type="text"
              value={newProject.imageUrl}
              onChange={(e) => setNewProject({...newProject, imageUrl: e.target.value})}
              placeholder="Image URL (optional)"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <textarea
            value={newProject.description}
            onChange={(e) => setNewProject({...newProject, description: e.target.value})}
            placeholder="Project description..."
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="url"
              value={newProject.liveUrl}
              onChange={(e) => setNewProject({...newProject, liveUrl: e.target.value})}
              placeholder="Live Demo URL"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="url"
              value={newProject.githubUrl}
              onChange={(e) => setNewProject({...newProject, githubUrl: e.target.value})}
              placeholder="GitHub Repository URL"
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <button
            onClick={addProject}
            disabled={!newProject.title || !newProject.description}
            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4 inline mr-2" />
            Add Project
          </button>
        </div>
        
        {/* Save/Cancel Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            <Save className="w-4 h-4 inline mr-2" />
            Save Portfolio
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
        {portfolio.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((project, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {project.title}
                  </h4>
                  <p className="text-gray-600 text-sm mb-3">
                    {project.description}
                  </p>
                </div>
                
                {/* Technologies */}
                {project.technologies && project.technologies.length > 0 && (
                  <div className="mb-4">
                    <h5 className="text-sm font-medium text-gray-700 mb-2">Technologies:</h5>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Domain and Type */}
                <div className="mb-4 space-y-1">
                  {project.domain && (
                    <div>
                      <span className="text-sm font-medium text-gray-700">Domain: </span>
                      <span className="text-sm text-gray-600">{project.domain}</span>
                    </div>
                  )}
                  {project.applicationType && (
                    <div>
                      <span className="text-sm font-medium text-gray-700">Type: </span>
                      <span className="text-sm text-gray-600">{project.applicationType}</span>
                    </div>
                  )}
                </div>
                
                {/* Links */}
                <div className="flex space-x-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors"
                    >
                      Live
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center px-3 py-1 bg-gray-800 text-white rounded text-sm hover:bg-gray-900 transition-colors"
                    >
                      Code
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-300 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Portfolio Projects Available
            </h3>
            <p className="text-gray-600">
              Add your projects to showcase your work and skills.
            </p>
          </div>
        )}
      </div>
      {isEditMode && (
        <button
          onClick={handleEdit}
          className="absolute -top-2 -right-2 p-2 bg-white border border-gray-300 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-gray-50"
          title="Edit Portfolio"
        >
          <Edit2 className="w-4 h-4 text-gray-600" />
        </button>
      )}
    </div>
  );
};

export default EditablePortfolio; 