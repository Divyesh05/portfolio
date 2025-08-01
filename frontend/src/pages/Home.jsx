import React from 'react';
import { useResume } from '../context/ResumeContext';
import { Download, Mail, Linkedin, MapPin, Phone } from 'lucide-react';
import EditableField from '../components/EditableField';

const Home = () => {
  const { resumeData, loading, isEditMode, updateField, updateContactField } = useResume();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <div className="mb-16">
            <EditableField
              value={resumeData.name}
              onSave={(value) => updateField('name', value)}
              isEditMode={isEditMode}
              className="text-5xl md:text-7xl font-bold text-gray-900 mb-6"
              placeholder="Enter your name"
            />
            <EditableField
              value={resumeData.title}
              onSave={(value) => updateField('title', value)}
              isEditMode={isEditMode}
              className="text-2xl md:text-3xl text-primary-600 font-semibold mb-8"
              placeholder="Enter your title"
            />
            <EditableField
              value={resumeData.summary}
              onSave={(value) => updateField('summary', value)}
              isEditMode={isEditMode}
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
              placeholder="Enter your professional summary"
              multiline={true}
              rows={4}
            />
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {resumeData.contact.email && (
              <div className="flex items-center justify-center space-x-2 text-gray-700">
                <Mail className="h-5 w-5 text-primary-600" />
                <EditableField
                  value={resumeData.contact.email}
                  onSave={(value) => updateContactField('email', value)}
                  isEditMode={isEditMode}
                  type="email"
                  className="hover:text-primary-600 transition-colors"
                  placeholder="Enter email"
                />
              </div>
            )}
            
            {resumeData.contact.phone && (
              <div className="flex items-center justify-center space-x-2 text-gray-700">
                <Phone className="h-5 w-5 text-primary-600" />
                <EditableField
                  value={resumeData.contact.phone}
                  onSave={(value) => updateContactField('phone', value)}
                  isEditMode={isEditMode}
                  type="tel"
                  className="hover:text-primary-600 transition-colors"
                  placeholder="Enter phone"
                />
              </div>
            )}
            
            {resumeData.contact.location && (
              <div className="flex items-center justify-center space-x-2 text-gray-700">
                <MapPin className="h-5 w-5 text-primary-600" />
                <EditableField
                  value={resumeData.contact.location}
                  onSave={(value) => updateContactField('location', value)}
                  isEditMode={isEditMode}
                  className=""
                  placeholder="Enter location"
                />
              </div>
            )}
            
            {resumeData.contact.linkedin && (
              <div className="flex items-center justify-center space-x-2 text-gray-700">
                <Linkedin className="h-5 w-5 text-primary-600" />
                <EditableField
                  value={resumeData.contact.linkedin}
                  onSave={(value) => updateContactField('linkedin', value)}
                  isEditMode={isEditMode}
                  type="url"
                  className="hover:text-primary-600 transition-colors"
                  placeholder="Enter LinkedIn URL"
                />
              </div>
            )}
          </div>

          {/* Call to Action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors duration-200"
            >
              Get In Touch
            </a>
            <a
              href="/about"
              className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
            >
              Learn More
            </a>
          </div>

          {/* Quick Stats */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">
                {resumeData.skills?.length || 0}
              </div>
              <div className="text-gray-600">Skills</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">
                {resumeData.experience?.length || 0}
              </div>
              <div className="text-gray-600">Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">
                {resumeData.education?.length || 0}
              </div>
              <div className="text-gray-600">Education</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home; 