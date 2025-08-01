import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { Globe, Smartphone, Monitor, Plus, Edit2, Save, Trash2, ExternalLink, Github, Eye } from 'lucide-react';
import EditablePortfolio from '../components/EditablePortfolio';

const Portfolio = () => {
  const { resumeData, loading } = useResume();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const portfolioData = resumeData.portfolio || [];

  // Categorize projects by application type
  const categorizeProjects = (projects) => {
    const categories = {
      'Web Applications': [],
      'Mobile Applications': [],
      'Desktop Applications': [],
      'Other Projects': []
    };

    projects?.forEach(project => {
      const type = project.applicationType?.toLowerCase() || '';
      if (type.includes('web')) {
        categories['Web Applications'].push(project);
      } else if (type.includes('mobile')) {
        categories['Mobile Applications'].push(project);
      } else if (type.includes('desktop')) {
        categories['Desktop Applications'].push(project);
      } else {
        categories['Other Projects'].push(project);
      }
    });

    return categories;
  };

  const projectCategories = categorizeProjects(portfolioData);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Web Applications':
        return <Globe className="w-6 h-6" />;
      case 'Mobile Applications':
        return <Smartphone className="w-6 h-6" />;
      case 'Desktop Applications':
        return <Monitor className="w-6 h-6" />;
      default:
        return <Globe className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Portfolio</h1>
            <p className="text-xl text-gray-600">
              Showcasing my projects across different domains and technologies
            </p>
          </div>

          {/* Portfolio Overview */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Project Portfolio
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                A collection of projects demonstrating my skills in web development, 
                mobile applications, desktop software, and various other domains.
              </p>
            </div>

            {/* Project Categories */}
            <div className="space-y-12">
              {Object.entries(projectCategories).map(([category, projects]) => (
                <div key={category} className="border-t border-gray-200 pt-8">
                  <div className="flex items-center mb-6">
                    <div className="text-blue-600 mr-3">
                      {getCategoryIcon(category)}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {category}
                    </h3>
                    <span className="ml-4 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {projects.length} {projects.length === 1 ? 'Project' : 'Projects'}
                    </span>
                  </div>
                  
                  {projects.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {projects.map((project, index) => (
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
                          
                          {/* Domain */}
                          {project.domain && (
                            <div className="mb-4">
                              <h5 className="text-sm font-medium text-gray-700 mb-1">Domain:</h5>
                              <span className="text-sm text-gray-600">{project.domain}</span>
                            </div>
                          )}
                          
                          {/* Links */}
                          <div className="flex space-x-2">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors"
                              >
                                <Eye className="w-3 h-3 mr-1" />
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
                                <Github className="w-3 h-3 mr-1" />
                                Code
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="text-gray-300 mb-4">
                        {getCategoryIcon(category)}
                      </div>
                      <p className="text-gray-500">No {category.toLowerCase()} available yet.</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Editable Portfolio Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Manage Portfolio
            </h2>
            
            <EditablePortfolio
              portfolio={portfolioData}
              onSave={(updatedPortfolio) => {
                // This will be handled by the context
                console.log('Portfolio updated:', updatedPortfolio);
              }}
              isEditMode={resumeData.isEditMode}
            />
          </div>

          {/* Portfolio Statistics */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {portfolioData.length}
              </div>
              <div className="text-gray-600">Total Projects</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {portfolioData.filter(p => p.liveUrl).length}
              </div>
              <div className="text-gray-600">Live Projects</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {new Set(portfolioData.flatMap(p => p.technologies || [])).size}
              </div>
              <div className="text-gray-600">Technologies Used</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">
                {new Set(portfolioData.map(p => p.domain).filter(Boolean)).size}
              </div>
              <div className="text-gray-600">Domains Covered</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio; 