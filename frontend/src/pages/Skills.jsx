import React from 'react';
import { useResume } from '../context/ResumeContext';
import { Code, Database, Globe, Smartphone, Server, Palette } from 'lucide-react';
import EditableSkills from '../components/EditableSkills';

const Skills = () => {
  const { resumeData, loading, isEditMode, updateSkills } = useResume();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  // Categorize skills (this is a simple categorization - you can enhance this)
  const categorizeSkills = (skills) => {
    const categories = {
      'Frontend Development': [],
      'Backend Development': [],
      'Database & Cloud': [],
      'Tools & Others': []
    };

    const frontendKeywords = ['react', 'vue', 'angular', 'javascript', 'typescript', 'html', 'css', 'sass', 'tailwind', 'bootstrap', 'jquery'];
    const backendKeywords = ['node', 'express', 'python', 'django', 'flask', 'java', 'spring', 'php', 'laravel', 'c#', '.net'];
    const databaseKeywords = ['mysql', 'postgresql', 'mongodb', 'redis', 'aws', 'azure', 'docker', 'kubernetes'];

    skills?.forEach(skill => {
      const skillLower = skill.toLowerCase();
      
      if (frontendKeywords.some(keyword => skillLower.includes(keyword))) {
        categories['Frontend Development'].push(skill);
      } else if (backendKeywords.some(keyword => skillLower.includes(keyword))) {
        categories['Backend Development'].push(skill);
      } else if (databaseKeywords.some(keyword => skillLower.includes(keyword))) {
        categories['Database & Cloud'].push(skill);
      } else {
        categories['Tools & Others'].push(skill);
      }
    });

    return categories;
  };

  const skillCategories = categorizeSkills(resumeData.skills);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Frontend Development':
        return <Globe className="w-6 h-6" />;
      case 'Backend Development':
        return <Server className="w-6 h-6" />;
      case 'Database & Cloud':
        return <Database className="w-6 h-6" />;
      case 'Tools & Others':
        return <Code className="w-6 h-6" />;
      default:
        return <Code className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h1>
            <p className="text-xl text-gray-600">
              Technical skills and technologies I work with
            </p>
          </div>

          {/* Skills Overview */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Technical Skills Overview
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                I have experience with a wide range of technologies and frameworks, 
                allowing me to build comprehensive solutions for various project requirements.
              </p>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Object.entries(skillCategories).map(([category, skills]) => (
                <div key={category} className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <div className="text-blue-600 mr-3">
                      {getCategoryIcon(category)}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {category}
                    </h3>
                  </div>
                  
                  {skills.length > 0 ? (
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
                  ) : (
                    <p className="text-gray-500 italic">No skills categorized yet</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* All Skills Display */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              All Skills
            </h2>
            
            <EditableSkills
              skills={resumeData.skills || []}
              onSave={updateSkills}
              isEditMode={isEditMode}
              className="flex flex-wrap gap-3 justify-center"
            />
          </div>

          {/* Skill Development */}
          <div className="mt-8 bg-blue-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-blue-900 mb-4 text-center">
              Continuous Learning
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Code className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-blue-900 mb-2">Stay Updated</h4>
                <p className="text-blue-800 text-sm">
                  Continuously learning new technologies and best practices
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-blue-900 mb-2">Modern Stack</h4>
                <p className="text-blue-800 text-sm">
                  Working with modern frameworks and development tools
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Server className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-blue-900 mb-2">Full Stack</h4>
                <p className="text-blue-800 text-sm">
                  End-to-end development from frontend to backend
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills; 