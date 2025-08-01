import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';

const ResumeContext = createContext();

const initialState = {
  resumeData: {
    name: 'Divyesh',
    title: 'Full Stack Developer',
    summary: 'Passionate developer with expertise in modern web technologies.',
    skills: ['React', 'Node.js', 'JavaScript', 'Python', 'MongoDB'],
    experience: [
      {
        title: 'Senior Developer',
        company: 'Tech Company',
        description: 'Led development of multiple web applications.',
        startDate: '2020',
        endDate: 'Present',
        skills: ['React', 'Node.js', 'MongoDB']
      }
    ],
    education: [
      {
        degree: 'Bachelor of Computer Science',
        institution: 'University Name',
        description: 'Graduated with honors',
        startDate: '2016',
        endDate: '2020',
        gpa: '3.8/4.0',
        achievements: ['Dean\'s List', 'Academic Excellence Award']
      }
    ],
    portfolio: [
      {
        title: 'E-commerce Platform',
        description: 'A full-stack e-commerce application with payment integration',
        domain: 'E-commerce',
        applicationType: 'Web Application',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com/example',
        imageUrl: ''
      }
    ],
    contact: {
      email: 'divyesh@example.com',
      phone: '+1 234 567 8900',
      location: 'City, Country',
      linkedin: 'https://linkedin.com/in/divyesh'
    }
  },
  loading: false,
  error: null,
  isEditMode: false,
  isAdmin: false
};

const resumeReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_RESUME_DATA':
      return { ...state, resumeData: action.payload, loading: false, error: null };
    case 'UPDATE_RESUME_DATA':
      return { 
        ...state, 
        resumeData: { ...state.resumeData, ...action.payload },
        loading: false,
        error: null 
      };
    case 'SET_EDIT_MODE':
      return { ...state, isEditMode: action.payload };
    case 'SET_ADMIN_STATUS':
      return { ...state, isAdmin: action.payload };
    case 'UPDATE_FIELD':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          [action.payload.field]: action.payload.value
        }
      };
    case 'UPDATE_CONTACT_FIELD':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          contact: {
            ...state.resumeData.contact,
            [action.payload.field]: action.payload.value
          }
        }
      };
    case 'UPDATE_SKILLS':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          skills: action.payload
        }
      };
    case 'UPDATE_EXPERIENCE':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          experience: action.payload
        }
      };
    case 'UPDATE_EDUCATION':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          education: action.payload
        }
      };
    case 'UPDATE_PORTFOLIO':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          portfolio: action.payload
        }
      };
    default:
      return state;
  }
};

export const ResumeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(resumeReducer, initialState);

  // Check if user is admin on mount
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      dispatch({ type: 'SET_ADMIN_STATUS', payload: true });
    }
  }, []);

  // Fetch resume data on component mount
  useEffect(() => {
    fetchResumeData();
  }, []);

  const fetchResumeData = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await axios.get('/api/resume-data');
      
      if (response.data && response.data.name) {
        dispatch({ type: 'SET_RESUME_DATA', payload: response.data });
      }
    } catch (error) {
      console.error('Error fetching resume data:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load resume data' });
    }
  };

  const updateResumeData = (newData) => {
    dispatch({ type: 'UPDATE_RESUME_DATA', payload: newData });
  };

  const setEditMode = (isEdit) => {
    dispatch({ type: 'SET_EDIT_MODE', payload: isEdit });
  };

  const setAdminStatus = (isAdmin) => {
    dispatch({ type: 'SET_ADMIN_STATUS', payload: isAdmin });
  };

  const updateField = (field, value) => {
    dispatch({ type: 'UPDATE_FIELD', payload: { field, value } });
  };

  const updateContactField = (field, value) => {
    dispatch({ type: 'UPDATE_CONTACT_FIELD', payload: { field, value } });
  };

  const updateSkills = (skills) => {
    dispatch({ type: 'UPDATE_SKILLS', payload: skills });
  };

  const updateExperience = (experience) => {
    dispatch({ type: 'UPDATE_EXPERIENCE', payload: experience });
  };

  const updateEducation = (education) => {
    dispatch({ type: 'UPDATE_EDUCATION', payload: education });
  };

  const updatePortfolio = (portfolio) => {
    dispatch({ type: 'UPDATE_PORTFOLIO', payload: portfolio });
  };

  const saveResumeData = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const token = localStorage.getItem('adminToken');
      
      const response = await axios.put('/api/admin/update-resume', state.resumeData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data) {
        dispatch({ type: 'SET_EDIT_MODE', payload: false });
        dispatch({ type: 'SET_ERROR', payload: null });
        return { success: true, message: 'Resume data saved successfully!' };
      }
    } catch (error) {
      console.error('Error saving resume data:', error);
      const errorMessage = error.response?.data?.error || 'Failed to save resume data';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      return { success: false, message: errorMessage };
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const value = {
    ...state,
    fetchResumeData,
    updateResumeData,
    setEditMode,
    setAdminStatus,
    updateField,
    updateContactField,
    updateSkills,
    updateExperience,
    updateEducation,
    updatePortfolio,
    saveResumeData
  };

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}; 