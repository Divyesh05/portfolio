import React, { useState } from 'react';
import { Download, FileText, Briefcase, GraduationCap, Code, Settings } from 'lucide-react';
import { useResume } from '../context/ResumeContext';

const PDFDownload = ({ isVisible, onClose }) => {
  const { resumeData } = useResume();
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [selectedSections, setSelectedSections] = useState({
    personal: true,
    summary: true,
    skills: true,
    experience: true,
    education: true,
    portfolio: true,
    contact: true
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const templates = [
    {
      id: 'modern',
      name: 'Modern Professional',
      description: 'Clean and contemporary design with emphasis on skills and experience',
      icon: <FileText className="w-6 h-6" />
    },
    {
      id: 'classic',
      name: 'Classic Traditional',
      description: 'Traditional resume format with clear sections and professional layout',
      icon: <Briefcase className="w-6 h-6" />
    },
    {
      id: 'creative',
      name: 'Creative Portfolio',
      description: 'Design-focused layout highlighting projects and creative work',
      icon: <Code className="w-6 h-6" />
    },
    {
      id: 'minimal',
      name: 'Minimal Clean',
      description: 'Simple and clean design with focus on content over styling',
      icon: <Settings className="w-6 h-6" />
    }
  ];

  const sections = [
    { id: 'personal', name: 'Personal Information', icon: <FileText className="w-4 h-4" /> },
    { id: 'summary', name: 'Professional Summary', icon: <FileText className="w-4 h-4" /> },
    { id: 'skills', name: 'Skills & Technologies', icon: <Code className="w-4 h-4" /> },
    { id: 'experience', name: 'Work Experience', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'education', name: 'Education', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'portfolio', name: 'Portfolio Projects', icon: <Code className="w-4 h-4" /> },
    { id: 'contact', name: 'Contact Information', icon: <FileText className="w-4 h-4" /> }
  ];

  const handleSectionToggle = (sectionId) => {
    setSelectedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const generatePDF = async () => {
    setIsGenerating(true);
    
    try {
      // Create a temporary div to render the content
      const contentDiv = document.createElement('div');
      contentDiv.style.position = 'absolute';
      contentDiv.style.left = '-9999px';
      contentDiv.style.top = '0';
      contentDiv.style.width = '210mm'; // A4 width
      contentDiv.style.padding = '20mm';
      contentDiv.style.backgroundColor = 'white';
      contentDiv.style.fontFamily = 'Arial, sans-serif';
      contentDiv.style.fontSize = '12px';
      contentDiv.style.lineHeight = '1.4';
      
      // Generate content based on selected sections and template
      contentDiv.innerHTML = generateContent();
      
      document.body.appendChild(contentDiv);
      
      // For now, we'll create a simple text-based download
      // In a real implementation, you would use jsPDF and html2canvas
      const content = generateTextContent();
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${resumeData.name.replace(/\s+/g, '_')}_Resume_${selectedTemplate}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      document.body.removeChild(contentDiv);
      
      alert('Resume downloaded successfully! (Note: This is a text version. PDF generation requires additional libraries)');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const generateContent = () => {
    let content = `
      <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
        <h1 style="color: #2563eb; margin-bottom: 10px;">${resumeData.name}</h1>
        <h2 style="color: #6b7280; margin-bottom: 20px;">${resumeData.title}</h2>
    `;

    if (selectedSections.summary && resumeData.summary) {
      content += `
        <div style="margin-bottom: 20px;">
          <h3 style="color: #374151; border-bottom: 2px solid #2563eb; padding-bottom: 5px;">Professional Summary</h3>
          <p>${resumeData.summary}</p>
        </div>
      `;
    }

    if (selectedSections.skills && resumeData.skills?.length > 0) {
      content += `
        <div style="margin-bottom: 20px;">
          <h3 style="color: #374151; border-bottom: 2px solid #2563eb; padding-bottom: 5px;">Skills & Technologies</h3>
          <p>${resumeData.skills.join(', ')}</p>
        </div>
      `;
    }

    if (selectedSections.experience && resumeData.experience?.length > 0) {
      content += `
        <div style="margin-bottom: 20px;">
          <h3 style="color: #374151; border-bottom: 2px solid #2563eb; padding-bottom: 5px;">Work Experience</h3>
      `;
      
      resumeData.experience.forEach(exp => {
        content += `
          <div style="margin-bottom: 15px;">
            <h4 style="color: #1f2937; margin-bottom: 5px;">${exp.title}</h4>
            <p style="color: #6b7280; margin-bottom: 5px;">${exp.company} | ${exp.startDate} - ${exp.endDate}</p>
            <p>${exp.description}</p>
            ${exp.skills?.length > 0 ? `<p style="color: #6b7280; font-size: 11px;">Technologies: ${exp.skills.join(', ')}</p>` : ''}
          </div>
        `;
      });
      
      content += `</div>`;
    }

    if (selectedSections.education && resumeData.education?.length > 0) {
      content += `
        <div style="margin-bottom: 20px;">
          <h3 style="color: #374151; border-bottom: 2px solid #2563eb; padding-bottom: 5px;">Education</h3>
      `;
      
      resumeData.education.forEach(edu => {
        content += `
          <div style="margin-bottom: 15px;">
            <h4 style="color: #1f2937; margin-bottom: 5px;">${edu.degree}</h4>
            <p style="color: #6b7280; margin-bottom: 5px;">${edu.institution} | ${edu.startDate} - ${edu.endDate}</p>
            <p>${edu.description}</p>
            ${edu.gpa ? `<p style="color: #6b7280;">GPA: ${edu.gpa}</p>` : ''}
            ${edu.achievements?.length > 0 ? `<p style="color: #6b7280; font-size: 11px;">Achievements: ${edu.achievements.join(', ')}</p>` : ''}
          </div>
        `;
      });
      
      content += `</div>`;
    }

    if (selectedSections.portfolio && resumeData.portfolio?.length > 0) {
      content += `
        <div style="margin-bottom: 20px;">
          <h3 style="color: #374151; border-bottom: 2px solid #2563eb; padding-bottom: 5px;">Portfolio Projects</h3>
      `;
      
      resumeData.portfolio.forEach(project => {
        content += `
          <div style="margin-bottom: 15px;">
            <h4 style="color: #1f2937; margin-bottom: 5px;">${project.title}</h4>
            <p style="color: #6b7280; margin-bottom: 5px;">${project.domain} | ${project.applicationType}</p>
            <p>${project.description}</p>
            ${project.technologies?.length > 0 ? `<p style="color: #6b7280; font-size: 11px;">Technologies: ${project.technologies.join(', ')}</p>` : ''}
          </div>
        `;
      });
      
      content += `</div>`;
    }

    if (selectedSections.contact && resumeData.contact) {
      content += `
        <div style="margin-bottom: 20px;">
          <h3 style="color: #374151; border-bottom: 2px solid #2563eb; padding-bottom: 5px;">Contact Information</h3>
          <p>Email: ${resumeData.contact.email}</p>
          <p>Phone: ${resumeData.contact.phone}</p>
          <p>Location: ${resumeData.contact.location}</p>
          ${resumeData.contact.linkedin ? `<p>LinkedIn: ${resumeData.contact.linkedin}</p>` : ''}
        </div>
      `;
    }

    content += `</div>`;
    return content;
  };

  const generateTextContent = () => {
    let content = `${resumeData.name}\n`;
    content += `${resumeData.title}\n`;
    content += '='.repeat(50) + '\n\n';

    if (selectedSections.summary && resumeData.summary) {
      content += `PROFESSIONAL SUMMARY\n`;
      content += '-'.repeat(20) + '\n';
      content += `${resumeData.summary}\n\n`;
    }

    if (selectedSections.skills && resumeData.skills?.length > 0) {
      content += `SKILLS & TECHNOLOGIES\n`;
      content += '-'.repeat(20) + '\n';
      content += `${resumeData.skills.join(', ')}\n\n`;
    }

    if (selectedSections.experience && resumeData.experience?.length > 0) {
      content += `WORK EXPERIENCE\n`;
      content += '-'.repeat(20) + '\n';
      
      resumeData.experience.forEach(exp => {
        content += `${exp.title}\n`;
        content += `${exp.company} | ${exp.startDate} - ${exp.endDate}\n`;
        content += `${exp.description}\n`;
        if (exp.skills?.length > 0) {
          content += `Technologies: ${exp.skills.join(', ')}\n`;
        }
        content += '\n';
      });
    }

    if (selectedSections.education && resumeData.education?.length > 0) {
      content += `EDUCATION\n`;
      content += '-'.repeat(20) + '\n';
      
      resumeData.education.forEach(edu => {
        content += `${edu.degree}\n`;
        content += `${edu.institution} | ${edu.startDate} - ${edu.endDate}\n`;
        content += `${edu.description}\n`;
        if (edu.gpa) {
          content += `GPA: ${edu.gpa}\n`;
        }
        if (edu.achievements?.length > 0) {
          content += `Achievements: ${edu.achievements.join(', ')}\n`;
        }
        content += '\n';
      });
    }

    if (selectedSections.portfolio && resumeData.portfolio?.length > 0) {
      content += `PORTFOLIO PROJECTS\n`;
      content += '-'.repeat(20) + '\n';
      
      resumeData.portfolio.forEach(project => {
        content += `${project.title}\n`;
        content += `${project.domain} | ${project.applicationType}\n`;
        content += `${project.description}\n`;
        if (project.technologies?.length > 0) {
          content += `Technologies: ${project.technologies.join(', ')}\n`;
        }
        content += '\n';
      });
    }

    if (selectedSections.contact && resumeData.contact) {
      content += `CONTACT INFORMATION\n`;
      content += '-'.repeat(20) + '\n';
      content += `Email: ${resumeData.contact.email}\n`;
      content += `Phone: ${resumeData.contact.phone}\n`;
      content += `Location: ${resumeData.contact.location}\n`;
      if (resumeData.contact.linkedin) {
        content += `LinkedIn: ${resumeData.contact.linkedin}\n`;
      }
    }

    return content;
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">Download Resume</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Template Selection */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Template</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {templates.map(template => (
                <div
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    selectedTemplate === template.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center mb-2">
                    <div className="text-blue-600 mr-3">{template.icon}</div>
                    <h4 className="font-semibold text-gray-900">{template.name}</h4>
                  </div>
                  <p className="text-sm text-gray-600">{template.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section Selection */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Sections</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {sections.map(section => (
                <label
                  key={section.id}
                  className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                >
                  <input
                    type="checkbox"
                    checked={selectedSections[section.id]}
                    onChange={() => handleSectionToggle(section.id)}
                    className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <div className="text-blue-600 mr-2">{section.icon}</div>
                  <span className="text-gray-900">{section.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Download Button */}
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={generatePDF}
              disabled={isGenerating}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Download Resume
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PDFDownload; 