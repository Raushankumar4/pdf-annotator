# PDF Annotator Full-Stack Application

## 📌 Overview
This is a full-stack **PDF Annotator** application built with the MERN stack.  
It allows users to upload PDF files, view them in the browser, highlight text, and persist highlights for later viewing.  
Each PDF is tracked using a unique UUID and stored locally on the server.  
Users can log in, manage their uploaded PDFs in a personal library, and restore saved highlights.

---

## 🚀 Features
- **User Authentication**: Register and login using email/password (JWT-based sessions)
- **PDF Upload**: Upload PDFs from local system (stored locally on server with UUIDs)
- **PDF Viewer**: In-browser viewer with pagination and zoom
- **Highlighting**: Select and highlight text across PDF pages (saved in DB)
- **Persistence**: Highlights are restored when the PDF is re-opened
- **My Library**: Dashboard to list, open, rename, or delete PDFs

---

## 🛠️ Tech Stack
- **Frontend**: React, Axios, React Router, React-PDF / React-PDF-Viewer (for rendering & highlights)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT (JSON Web Token)
- **Storage**: Local file system (for PDFs)
- **UUID Handling**: `uuid` package
- **File Uploads**: `multer`

---

## 📂 Folder Structure
```
/backend
   ├── models/        # Mongoose models (User, PDFFile, Highlight)
   ├── routes/        # Express routes (auth, pdf, highlight)
   ├── middleware/    # JWT authentication middleware
   ├── uploads/       # Uploaded PDF files (local storage)
   ├── server.js      # Express server entry point
   └── .env           # Environment variables

/frontend
   ├── src/
   │   ├── pages/     # React pages (Login, Signup, Library, Viewer)
   │   ├── components/# Shared React components
   │   ├── lib/       # Axios API config
   │   └── App.jsx    # Main React app routes
   ├── public/
   └── .env           # Frontend environment variables
```

---

## ⚙️ Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env file with Mongo URI & JWT secret
npm run dev
```
Backend will run on **http://localhost:4000**

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Set REACT_APP_API=http://localhost:4000 in .env
npm start
```
Frontend will run on **http://localhost:3000**

---

## 🔑 Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb://localhost:27017/pdf_annotator
JWT_SECRET=your_jwt_secret_here
PORT=4000
UPLOAD_DIR=./uploads
```

### Frontend (.env)
```
REACT_APP_API=http://localhost:4000
```

---

## 📌 API Endpoints

### Authentication
- `POST /auth/signup` → Register new user
- `POST /auth/login` → Login user (returns JWT)

### PDFs
- `POST /pdf/upload` → Upload PDF file (returns UUID)
- `GET /pdf/list` → List PDFs for logged-in user
- `GET /pdf/:uuid` → Fetch PDF metadata by UUID
- `DELETE /pdf/:id` → Delete PDF

### Highlights
- `POST /highlight/create` → Save new highlight
- `GET /highlight/list/:uuid` → List highlights for PDF
- `DELETE /highlight/:id` → Delete highlight

---

## ✅ Success Criteria
- Users can only view/manage their own PDFs and highlights
- Highlights persist and reload correctly using UUIDs
- Files are stored locally and linked in DB
- App works reliably across login sessions

---


