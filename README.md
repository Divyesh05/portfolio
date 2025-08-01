# Portfolio with Admin PDF Upload Feature

A modern portfolio website with an admin-only PDF resume upload and parsing feature. Built with React, Express.js, and Tailwind CSS.

## 🚀 Features

- **Admin-only PDF Upload**: Secure admin panel for uploading and parsing resume PDFs
- **Automatic Resume Parsing**: Extracts name, title, summary, skills, experience, education, and contact info
- **Dynamic Portfolio**: Portfolio content updates automatically based on parsed resume data
- **Modern UI**: Beautiful, responsive design with Tailwind CSS
- **JWT Authentication**: Secure admin access with token-based authentication
- **Context API**: Global state management for resume data

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- Axios
- Lucide React (Icons)
- Context API for state management

### Backend
- Express.js
- Multer (File upload)
- pdf-parse (PDF parsing)
- JWT (Authentication)
- CORS
- bcryptjs

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Divyesh05/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd backend && npm install
   
   # Install frontend dependencies
   cd ../frontend && npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   ADMIN_PASSWORD=admin123
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

4. **Start the development servers**
   ```bash
   # From the root directory
   npm run dev
   ```

   This will start both the backend (port 5000) and frontend (port 3000) servers.

## 🔐 Admin Access

1. Navigate to `/admin/login` in your browser
2. Use the password: `admin123` (or the one you set in `.env`)
3. After successful login, you'll be redirected to `/admin/upload`
4. Upload your resume PDF to automatically update your portfolio

## 📄 PDF Resume Format

The system can parse the following information from your PDF resume:

- **Name & Title**: Extracted from the first line or "Name:" field
- **Summary**: Extracted from "Summary:", "Objective:", or "Profile:" sections
- **Skills**: Extracted from "Skills:", "Technical Skills:", or "Expertise:" sections
- **Experience**: Basic extraction from "Experience" or "Work History" sections
- **Education**: Basic extraction from "Education" or "Academic" sections
- **Contact**: Email, phone, location, and LinkedIn URL

## 🎨 Portfolio Pages

- **Home** (`/`): Hero section with name, title, and summary
- **About** (`/about`): Detailed professional summary and highlights
- **Skills** (`/skills`): Categorized technical skills display
- **Experience** (`/experience`): Work experience timeline
- **Education** (`/education`): Educational background and achievements
- **Contact** (`/contact`): Contact information and contact form

## 🔧 API Endpoints

### Public Endpoints
- `GET /api/resume-data` - Get parsed resume data
- `GET /api/health` - Health check

### Admin Endpoints (Protected)
- `POST /api/admin/login` - Admin login
- `POST /api/admin/upload` - Upload and parse PDF resume

## 📁 Project Structure

```
portfolio/
├── backend/
│   ├── index.js          # Main server file
│   ├── package.json      # Backend dependencies
│   └── uploads/          # PDF uploads and parsed data
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── context/      # Context API for state
│   │   ├── pages/        # Page components
│   │   └── App.js        # Main app component
│   ├── package.json      # Frontend dependencies
│   └── tailwind.config.js
├── package.json          # Root package.json
└── README.md
```

## 🚀 Deployment

### Backend Deployment
1. Set up your environment variables in production
2. Install dependencies: `npm install`
3. Start the server: `npm start`

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy the `build` folder to your hosting service

## 🔒 Security Notes

- Change the default admin password in production
- Use a strong JWT secret
- Consider implementing rate limiting
- Add input validation and sanitization
- Use HTTPS in production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Note**: This is a development setup. For production deployment, make sure to:
- Change default passwords
- Use environment variables for sensitive data
- Implement proper error handling
- Add logging and monitoring
- Set up proper CORS configuration