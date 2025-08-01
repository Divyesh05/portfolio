const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'resume-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// Admin credentials (in production, use environment variables)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Middleware to verify admin token
const verifyAdminToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role === 'admin') {
      req.user = decoded;
      next();
    } else {
      res.status(403).json({ error: 'Admin access required' });
    }
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Admin login route
app.post('/api/admin/login', async (req, res) => {
  try {
    const { password } = req.body;
    
    if (password === ADMIN_PASSWORD) {
      const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '24h' });
      res.json({ token, message: 'Login successful' });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// PDF upload and parsing route (admin only)
app.post('/api/admin/upload', verifyAdminToken, upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filePath = req.file.path;
    const dataBuffer = fs.readFileSync(filePath);
    
    // Parse PDF
    const pdfData = await pdfParse(dataBuffer);
    const text = pdfData.text;
    
    // Extract resume data using regex patterns
    const parsedData = parseResumeData(text);
    
    // Save parsed data to a JSON file
    const dataPath = path.join(uploadsDir, 'parsed-resume-data.json');
    fs.writeFileSync(dataPath, JSON.stringify(parsedData, null, 2));
    
    res.json({
      message: 'Resume uploaded and parsed successfully',
      data: parsedData,
      filename: req.file.filename
    });
    
  } catch (error) {
    console.error('Error processing PDF:', error);
    res.status(500).json({ error: 'Error processing PDF file' });
  }
});

// Dual resume upload and merging route
app.post('/api/admin/dual-upload', verifyAdminToken, upload.fields([
  { name: 'linkedinResume', maxCount: 1 },
  { name: 'backupResume', maxCount: 1 }
]), async (req, res) => {
  try {
    if (!req.files.linkedinResume) {
      return res.status(400).json({ error: 'LinkedIn resume is required' });
    }

    const linkedinFile = req.files.linkedinResume[0];
    const backupFile = req.files.backupResume ? req.files.backupResume[0] : null;

    // Parse LinkedIn resume
    const linkedinDataBuffer = fs.readFileSync(linkedinFile.path);
    const linkedinPdfData = await pdfParse(linkedinDataBuffer);
    const linkedinParsedData = parseResumeData(linkedinPdfData.text);

    // Parse backup resume if provided
    let backupParsedData = null;
    if (backupFile) {
      const backupDataBuffer = fs.readFileSync(backupFile.path);
      const backupPdfData = await pdfParse(backupDataBuffer);
      backupParsedData = parseResumeData(backupPdfData.text);
    }

    // Merge the data intelligently
    const mergedData = mergeResumeData(linkedinParsedData, backupParsedData);

    // Save merged data
    const dataPath = path.join(uploadsDir, 'parsed-resume-data.json');
    fs.writeFileSync(dataPath, JSON.stringify(mergedData, null, 2));

    res.json({
      message: 'Resumes uploaded and merged successfully',
      data: mergedData,
      linkedinFilename: linkedinFile.filename,
      backupFilename: backupFile ? backupFile.filename : null
    });

  } catch (error) {
    console.error('Error processing resumes:', error);
    res.status(500).json({ error: 'Error processing resume files' });
  }
});

// Update resume data route (admin only)
app.put('/api/admin/update-resume', verifyAdminToken, async (req, res) => {
  try {
    const updatedData = req.body;
    
    // Validate the data structure
    if (!updatedData || typeof updatedData !== 'object') {
      return res.status(400).json({ error: 'Invalid data format' });
    }

    // Save updated data to JSON file
    const dataPath = path.join(uploadsDir, 'parsed-resume-data.json');
    fs.writeFileSync(dataPath, JSON.stringify(updatedData, null, 2));
    
    res.json({
      message: 'Resume data updated successfully',
      data: updatedData
    });
    
  } catch (error) {
    console.error('Error updating resume data:', error);
    res.status(500).json({ error: 'Error updating resume data' });
  }
});

// Get parsed resume data
app.get('/api/resume-data', (req, res) => {
  try {
    const dataPath = path.join(uploadsDir, 'parsed-resume-data.json');
    if (fs.existsSync(dataPath)) {
      const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
      res.json(data);
    } else {
      res.json({ message: 'No resume data available' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error reading resume data' });
  }
});

// Function to parse resume data from text
function parseResumeData(text) {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line);
  
  const parsedData = {
    name: '',
    title: '',
    summary: '',
    skills: [],
    experience: [],
    education: [],
    contact: {
      email: '',
      phone: '',
      location: '',
      linkedin: ''
    }
  };

  // Extract name (usually first line or after "Name:")
  const nameMatch = text.match(/(?:Name:?\s*)([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i);
  if (nameMatch) {
    parsedData.name = nameMatch[1];
  } else if (lines.length > 0) {
    parsedData.name = lines[0];
  }

  // Extract title
  const titleMatch = text.match(/(?:Title:?\s*|Position:?\s*)([^.\n]+)/i);
  if (titleMatch) {
    parsedData.title = titleMatch[1].trim();
  }

  // Extract summary
  const summaryMatch = text.match(/(?:Summary:?\s*|Objective:?\s*|Profile:?\s*)([^.\n]+(?:\.[^.\n]+)*)/i);
  if (summaryMatch) {
    parsedData.summary = summaryMatch[1].trim();
  }

  // Extract skills
  const skillsMatch = text.match(/(?:Skills:?\s*|Technical Skills:?\s*|Expertise:?\s*)([^.\n]+(?:\.[^.\n]+)*)/i);
  if (skillsMatch) {
    const skillsText = skillsMatch[1];
    parsedData.skills = skillsText.split(/[,;•]/).map(skill => skill.trim()).filter(skill => skill);
  }

  // Extract email
  const emailMatch = text.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
  if (emailMatch) {
    parsedData.contact.email = emailMatch[0];
  }

  // Extract phone
  const phoneMatch = text.match(/(?:\+?1[-.\s]?)?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})/);
  if (phoneMatch) {
    parsedData.contact.phone = phoneMatch[0];
  }

  // Extract LinkedIn
  const linkedinMatch = text.match(/linkedin\.com\/in\/[a-zA-Z0-9-]+/i);
  if (linkedinMatch) {
    parsedData.contact.linkedin = 'https://www.' + linkedinMatch[0];
  }

  // Extract experience (basic pattern)
  const experienceSections = text.split(/(?:Experience|Work History|Employment)/i);
  if (experienceSections.length > 1) {
    const experienceText = experienceSections[1];
    // Simple extraction - in production, use more sophisticated parsing
    parsedData.experience = [{
      title: 'Extracted from PDF',
      company: 'See PDF for details',
      description: experienceText.substring(0, 200) + '...'
    }];
  }

  // Extract education (basic pattern)
  const educationSections = text.split(/(?:Education|Academic)/i);
  if (educationSections.length > 1) {
    const educationText = educationSections[1];
    parsedData.education = [{
      degree: 'Extracted from PDF',
      institution: 'See PDF for details',
      description: educationText.substring(0, 200) + '...'
    }];
  }

  return parsedData;
}

function mergeResumeData(primary, fallback) {
  if (!fallback) return primary;
  const merged = { ...primary };
  if (!merged.name && fallback.name) merged.name = fallback.name;
  if (!merged.title && fallback.title) merged.title = fallback.title;
  if (!merged.summary && fallback.summary) merged.summary = fallback.summary;
  merged.skills = Array.from(new Set([...(merged.skills || []), ...(fallback.skills || [])]));
  merged.experience = [
    ...(merged.experience || []),
    ...((fallback.experience || []).filter(exp =>
      !merged.experience?.some(e => e.title === exp.title && e.company === exp.company)
    ))
  ];
  merged.education = [
    ...(merged.education || []),
    ...((fallback.education || []).filter(edu =>
      !merged.education?.some(e => e.degree === edu.degree && e.institution === edu.institution)
    ))
  ];
  merged.contact = {
    ...merged.contact,
    ...fallback.contact
  };
  return merged;
}

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Admin upload endpoint: http://localhost:${PORT}/api/admin/upload`);
}); 