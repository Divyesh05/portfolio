import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Edit2, Save, LogOut, Download } from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import PDFDownload from './PDFDownload';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showPDFDownload, setShowPDFDownload] = useState(false);
  const location = useLocation();
  const { isAdmin, isEditMode, setEditMode, saveResumeData, loading } = useResume();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Experience', path: '/experience' },
    { name: 'Education', path: '/education' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleEditToggle = () => {
    setEditMode(!isEditMode);
  };

  const handleSave = async () => {
    const result = await saveResumeData();
    if (result.success) {
      alert(result.message);
    } else {
      alert('Error: ' + result.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    window.location.reload();
  };

  return (
    <>
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0">
                <h1 className="text-xl font-bold text-blue-600">Divyesh</h1>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActive(item.path)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Admin Controls */}
            {isAdmin && (
              <div className="hidden md:flex items-center space-x-4">
                <button
                  onClick={() => setShowPDFDownload(true)}
                  className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium flex items-center space-x-1"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </button>
                
                <button
                  onClick={handleEditToggle}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-1 ${
                    isEditMode
                      ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Edit2 className="w-4 h-4" />
                  <span>{isEditMode ? 'Exit Edit' : 'Edit Mode'}</span>
                </button>
                
                {isEditMode && (
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm font-medium flex items-center space-x-1"
                  >
                    <Save className="w-4 h-4" />
                    <span>{loading ? 'Saving...' : 'Save'}</span>
                  </button>
                )}
                
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md text-sm font-medium flex items-center space-x-1"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-2">
              {isAdmin && (
                <>
                  <button
                    onClick={() => setShowPDFDownload(true)}
                    className="p-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={handleEditToggle}
                    className={`p-2 rounded-md text-sm font-medium ${
                      isEditMode
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  
                  {isEditMode && (
                    <button
                      onClick={handleSave}
                      disabled={loading}
                      className="p-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-300"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                  )}
                </>
              )}
              
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              >
                {isOpen ? (
                  <X className="block h-6 w-6" />
                ) : (
                  <Menu className="block h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    isActive(item.path)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {isAdmin && (
                <div className="pt-4 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setShowPDFDownload(true);
                      setIsOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 bg-green-600 text-white hover:bg-green-700 rounded-md text-base font-medium flex items-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md text-base font-medium flex items-center space-x-2 mt-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* PDF Download Modal */}
      <PDFDownload
        isVisible={showPDFDownload}
        onClose={() => setShowPDFDownload(false)}
      />
    </>
  );
};

export default Navbar; 