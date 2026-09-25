# 🏨 HostelEase

A modern **Hostel Management System** built with **Spring Boot**, **React**, and **PostgreSQL** to streamline hostel administration and improve communication between students and hostel administrators.

## 📖 Overview

HostelEase is a role-based web application that digitizes hostel operations by providing an efficient platform for student registration, leave management, issue tracking, and notifications. The system eliminates manual paperwork while ensuring secure access through JWT authentication.

## 🎥 Demo Video

https://github.com/rutujas070/JAVA_Programming/issues/1

## ✨ Key Features

### 👨‍🎓 Student
- Secure Login & Registration
- Multi-Step Student Registration
- Student Dashboard
- Apply for Leave
- Track Leave Status
- Submit Hostel Issues
- View Issue Status
- Receive Notifications
- Profile Management

### 👩‍💼 Rector
- Secure Login
- Dashboard Overview
- Approve/Reject Student Registrations
- Manage Leave Requests
- View & Resolve Student Issues
- Send Notifications
- Manage Student Records

### 🔐 Security
- JWT Authentication
- Role-Based Authorization
- Password Encryption
- Protected REST APIs
- Spring Security Integration

# 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| Frontend | React, Vite, Tailwind CSS, Axios |
| Backend | Spring Boot, Spring Security, Spring Data JPA, Hibernate |
| Database | PostgreSQL |
| Authentication | JWT |
| Tools | Git, GitHub, Postman, Maven, Docker |


# 📁 Project Structure

HostelEase/
│
├── backend/
│   └── Spring Boot Application
│
├── frontend/
│   └── React Application
│
└── README.md

# 🚀 Getting Started

## Prerequisites

- Java 21+
- Maven
- Node.js
- npm
- PostgreSQL
- Docker (Optional)


## Backend Setup

bash
cd backend

Configure your PostgreSQL database in:

src/main/resources/application.properties

Run the backend:

bash
mvn clean install
mvn spring-boot:run

Backend runs at:

http://localhost:8080

## Frontend Setup

bash
cd frontend
npm install
npm run dev

Frontend runs at:

http://localhost:5173

# 🗄️ Database

The application uses **PostgreSQL** as its primary database.

### Main Entities

- Users
- Students
- Leave Requests
- Student Issues
- Notifications


# 🔄 Application Workflow

Student
   │
   ▼
Register / Login
   │
   ▼
Complete Registration
   │
   ▼
Apply Leave / Raise Issue
   │
   ▼
Rector Reviews Request
   │
   ▼
Approve / Reject
   │
   ▼
Notification Sent
   │
   ▼
Student Receives Update

# 🔐 Authentication Flow

- User logs in with credentials.
- Spring Security authenticates the request.
- JWT token is generated.
- Token is used for authenticated API requests.
- Role-based authorization controls access to protected resources.

# 📌 REST API Modules

### Authentication
- Register
- Login

### Student
- Registration
- Leave Management
- Issue Management
- Notifications

### Rector
- Student Approval
- Leave Approval
- Issue Resolution
- Notification Management


# 🌱 Future Enhancements

- Email Notifications
- QR Code Hostel Entry
- Room Allocation
- Attendance Management
- Fee Management
- Parent Portal

# 🤝 Contributing

Contributions are welcome. Feel free to fork the repository, create a feature branch, and submit a pull request.



# 👩‍💻 Author

**Rutuja Shinde**

Computer Engineering Graduate | Full Stack Java Developer | Flutter Developer


⭐ If you found this project useful, please consider giving it a **star** on GitHub.
