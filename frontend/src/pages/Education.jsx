import React from 'react';
import { useResume } from '../context/ResumeContext';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import EditableEducation from '../components/EditableEducation';

const Education = () => {
  const { resumeData, loading, isEditMode, updateEducation } = useResume();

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
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Education</h1>
            <p className="text-xl text-gray-600">
              My academic background and qualifications
            </p>
          </div>

          {/* Education Timeline */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <EditableEducation
              education={resumeData.education || []}
              onSave={updateEducation}
              isEditMode={isEditMode}
            />
          </div>

          {/* Additional Information */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Certifications */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Award className="w-6 h-6 mr-2 text-blue-600" />
                Certifications
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">AWS Certified Developer</h4>
                    <p className="text-sm text-gray-600">Amazon Web Services</p>
                  </div>
                  <span className="text-xs text-gray-500">2023</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">React Developer</h4>
                    <p className="text-sm text-gray-600">Meta</p>
                  </div>
                  <span className="text-xs text-gray-500">2022</span>
                </div>
              </div>
            </div>

            {/* Academic Achievements */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <GraduationCap className="w-6 h-6 mr-2 text-blue-600" />
                Academic Achievements
              </h3>
              <div className="space-y-3">
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-3 h-3 bg-blue-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Dean's List - 3 semesters</span>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-3 h-3 bg-blue-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Academic Excellence Award</span>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <div className="w-3 h-3 bg-blue-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Research Project Recognition</span>
                </div>
              </div>
            </div>
          </div>

          {/* Learning Philosophy */}
          <div className="mt-8 bg-blue-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-4 text-center">
              Learning Philosophy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-blue-900 mb-2">Continuous Learning</h4>
                <p className="text-blue-800 text-sm">
                  Always staying updated with latest technologies and industry trends
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-blue-900 mb-2">Practical Application</h4>
                <p className="text-blue-800 text-sm">
                  Applying theoretical knowledge to real-world projects and challenges
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-blue-900 mb-2">Lifelong Growth</h4>
                <p className="text-blue-800 text-sm">
                  Committed to personal and professional development throughout career
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education; 