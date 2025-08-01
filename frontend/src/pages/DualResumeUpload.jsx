import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Upload, FileText, CheckCircle, AlertCircle, Loader, Linkedin, File, Merge } from 'lucide-react';
import { useResume } from '../context/ResumeContext';

const DualResumeUpload = () => {
  const [linkedinResume, setLinkedinResume] = useState(null);
  const [backupResume, setBackupResume] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [mergedData, setMergedData] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  
  const navigate = useNavigate();
  const { fetchResumeData } = useResume();

  const handleFileChange = (fileType, e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      if (fileType === 'linkedin') {
        setLinkedinResume(selectedFile);
      } else {
        setBackupResume(selectedFile);
      }
      setMessage('');
    } else {
      setMessage('Please select a valid PDF file');
      setMessageType('error');
    }
  };

  const handleUpload = async () => {
    if (!linkedinResume) {
      setMessage('Please upload your LinkedIn resume first');
      setMessageType('error');
      return;
    }

    setUploading(true);
    setMessage('');

    try {
      const formData = new FormData();
      formData.append('linkedinResume', linkedinResume);
      if (backupResume) {
        formData.append('backupResume', backupResume);
      }

      const token = localStorage.getItem('adminToken');
      const response = await axios.post('/api/admin/dual-upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });

      setMergedData(response.data.data);
      setMessage('Resumes uploaded and merged successfully!');
      setMessageType('success');
      setShowPreview(true);
      
      await fetchResumeData();

    } catch (error) {
      console.error('Upload error:', error);
      setMessage(error.response?.data?.error || 'Upload failed. Please try again.');
      setMessageType('error');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Dual Resume Upload
            </h1>
            <p className="text-gray-600">
              Upload LinkedIn resume + backup resume for intelligent merging
            </p>
          </div>

          {/* Upload Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* LinkedIn Resume */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Linkedin className="w-5 h-5 mr-2 text-blue-600" />
                LinkedIn Resume (Primary)
              </h2>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                <label htmlFor="linkedin-resume" className="cursor-pointer">
                  <span className="text-primary-600 hover:text-primary-700 font-medium">
                    Upload LinkedIn Resume
                  </span>
                </label>
                <input
                  id="linkedin-resume"
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleFileChange('linkedin', e)}
                  className="hidden"
                />
              </div>

              {linkedinResume && (
                <div className="mt-4 bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-blue-500 mr-3" />
                    <div>
                      <p className="font-medium text-blue-900">{linkedinResume.name}</p>
                      <p className="text-sm text-blue-600">
                        {(linkedinResume.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Backup Resume */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <File className="w-5 h-5 mr-2 text-gray-600" />
                Backup Resume (Optional)
              </h2>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                <label htmlFor="backup-resume" className="cursor-pointer">
                  <span className="text-gray-600 hover:text-gray-700 font-medium">
                    Upload Backup Resume
                  </span>
                </label>
                <input
                  id="backup-resume"
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleFileChange('backup', e)}
                  className="hidden"
                />
              </div>

              {backupResume && (
                <div className="mt-4 bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-gray-500 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">{backupResume.name}</p>
                      <p className="text-sm text-gray-600">
                        {(backupResume.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Upload Button */}
          <div className="text-center mb-8">
            <button
              onClick={handleUpload}
              disabled={!linkedinResume || uploading}
              className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 flex items-center mx-auto ${
                !linkedinResume || uploading
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-primary-600 text-white hover:bg-primary-700'
              }`}
            >
              {uploading ? (
                <>
                  <Loader className="animate-spin h-5 w-5 mr-2" />
                  Processing Resumes...
                </>
              ) : (
                <>
                  <Merge className="h-5 w-5 mr-2" />
                  Merge & Process Resumes
                </>
              )}
            </button>
          </div>

          {/* Data Preview */}
          {showPreview && mergedData && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Merged Data Preview
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {mergedData.skills?.length || 0}
                  </div>
                  <div className="text-sm text-blue-800">Skills</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {mergedData.experience?.length || 0}
                  </div>
                  <div className="text-sm text-green-800">Experience</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {mergedData.education?.length || 0}
                  </div>
                  <div className="text-sm text-purple-800">Education</div>
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={() => {
                    setShowPreview(false);
                    setMergedData(null);
                  }}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Save to Portfolio
                </button>
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">
              How It Works
            </h3>
            <div className="text-sm text-blue-800 space-y-2">
              <p>• <strong>LinkedIn Resume:</strong> Primary source for structured data</p>
              <p>• <strong>Backup Resume:</strong> Fills in missing information</p>
              <p>• <strong>Smart Merge:</strong> Prioritizes LinkedIn data, uses backup for gaps</p>
              <p>• <strong>No Duplicates:</strong> Automatically removes duplicate entries</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DualResumeUpload;