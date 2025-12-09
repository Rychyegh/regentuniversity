# Regent University Portal

A comprehensive student and lecturer portal system for Regent University College of Science and Technology.

## Features

### Student Portal

- **Dashboard**: Overview of student information and quick actions
- **Course Registration**: Register for courses online
- **Resit Registration**: Register for courses that need to be resat
- **hostel Registration**: Book university accommodation
- **Fee Payment Status**: Check if bank payments have been reflected
- **Results**: View academic results with CGPA calculation
- **Graduation List**: Check graduation eligibility and view all candidates

### Lecturer Portal

- **Dashboard**: Overview of courses and students
- **Upload Results**: Upload student results manually or via Excel file

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Technology Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library

## Project Structure

```
├── app/
│   ├── student/          # Student portal pages
│   ├── lecturer/         # Lecturer portal pages
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/
│   └── Navbar.tsx        # Navigation component
├── contexts/
│   └── AuthContext.tsx   # Authentication context
├── app/
│   └── login/
│       └── page.tsx      # Login page
├── public/
│   └── logo-regent-sub.png  # University logo
└── package.json
```

## Authentication

The portal includes a login system with separate authentication for students and lecturers:

- **Login Page**: Access at `/login` with toggle between Student and Lecturer login
- **Demo Credentials**:
  - Student: `student` / `student123`
  - Lecturer: `lecturer` / `lecturer123`
- **Session Management**: User sessions are stored in localStorage
- **Route Protection**: Protected routes automatically redirect to login if not authenticated

## Notes

- This is a frontend prototype with mock data and authentication
- For production use, you'll need to:
  - Connect to a backend API/database
  - Implement secure authentication (JWT tokens, session management)
  - Add form validation
  - Implement file upload functionality
  - Add proper error handling
  - Replace localStorage with secure session management

## License

© Regent University College of Science and Technology
