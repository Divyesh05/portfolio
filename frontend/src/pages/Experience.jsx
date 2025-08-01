import React from 'react';
import { useResume } from '../context/ResumeContext';
import { Briefcase, Calendar, MapPin, Building } from 'lucide-react';
import EditableExperience from '../components/EditableExperience';

const Experience = () => {
  const { resumeData, loading, isEditMode, updateExperience } = useResume();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Work Experience</h1>
            <p className="text-xl text-gray-600">
              My professional journey and career highlights
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <EditableExperience
              experience={resumeData.experience || []}
              onSave={updateExperience}
              isEditMode={isEditMode}
            />
          </div>

          {/* Professional Summary */}
          <div className="mt-8 bg-blue-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-4 text-center">
              Professional Approach
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-blue-900 mb-2">Problem Solving</h4>
                <p className="text-blue-800 text-sm">
                  Analytical approach to complex technical challenges
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-blue-900 mb-2">Team Collaboration</h4>
                <p className="text-blue-800 text-sm">
                  Effective communication and teamwork skills
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              Interested in working together?
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience; 