import React from 'react';
import { useResume } from '../context/ResumeContext';
import { User, Mail, Phone, MapPin, Linkedin, Calendar } from 'lucide-react';

const About = () => {
  const { resumeData, loading } = useResume();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">About Me</h1>
            <p className="text-xl text-gray-600">
              Get to know me better
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Information */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="text-center mb-6">
                  <div className="w-32 h-32 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-4">
                    <User className="w-16 h-16 text-primary-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">{resumeData.name}</h2>
                  <p className="text-primary-600 font-medium">{resumeData.title}</p>
                </div>

                {/* Contact Details */}
                <div className="space-y-4">
                  {resumeData.contact.email && (
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-primary-600" />
                      <a 
                        href={`mailto:${resumeData.contact.email}`}
                        className="text-gray-700 hover:text-primary-600 transition-colors"
                      >
                        {resumeData.contact.email}
                      </a>
                    </div>
                  )}
                  
                  {resumeData.contact.phone && (
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-primary-600" />
                      <a 
                        href={`tel:${resumeData.contact.phone}`}
                        className="text-gray-700 hover:text-primary-600 transition-colors"
                      >
                        {resumeData.contact.phone}
                      </a>
                    </div>
                  )}
                  
                  {resumeData.contact.location && (
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-primary-600" />
                      <span className="text-gray-700">{resumeData.contact.location}</span>
                    </div>
                  )}
                  
                  {resumeData.contact.linkedin && (
                    <div className="flex items-center space-x-3">
                      <Linkedin className="w-5 h-5 text-primary-600" />
                      <a 
                        href={resumeData.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 hover:text-primary-600 transition-colors"
                      >
                        LinkedIn Profile
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* About Content */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Professional Summary</h3>
                
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {resumeData.summary}
                  </p>
                </div>

                {/* Key Highlights */}
                <div className="mt-8">
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">Key Highlights</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-semibold text-gray-900 mb-2">Experience</h5>
                      <p className="text-gray-600">
                        {resumeData.experience?.length || 0} years of professional experience
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-semibold text-gray-900 mb-2">Skills</h5>
                      <p className="text-gray-600">
                        {resumeData.skills?.length || 0} technical skills and competencies
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-semibold text-gray-900 mb-2">Education</h5>
                      <p className="text-gray-600">
                        {resumeData.education?.length || 0} educational qualifications
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-semibold text-gray-900 mb-2">Focus Areas</h5>
                      <p className="text-gray-600">
                        Web Development, Software Engineering, Problem Solving
                      </p>
                    </div>
                  </div>
                </div>

                {/* Professional Approach */}
                <div className="mt-8">
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">Professional Approach</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        Focus on delivering high-quality, scalable solutions that meet business requirements
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        Continuous learning and staying updated with the latest technologies and best practices
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        Strong emphasis on clean code, testing, and documentation
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-700">
                        Collaborative team player with excellent communication skills
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About; 