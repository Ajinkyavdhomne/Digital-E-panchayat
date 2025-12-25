# Digital E-Gram Panchayat System

## Project Overview
The **Digital E-Gram Panchayat System** is a web-based application designed to digitalize Gram Panchayat services. It enables citizens to apply for services online, while administrators and staff manage services and applications efficiently using role-based access control.

The system is built using **HTML, CSS, JavaScript, Firebase Authentication, and Cloud Firestore**.

---

## Features

### User Module
- User registration and login
- View available Panchayat services
- Apply for services online
- Secure logout

### Admin / Officer Module
- Admin login
- Add and manage services
- View all user applications
- Role-based access control

### Staff Module
- Staff login
- View assigned applications
- Update application status (Approved / Rejected)

### Security & Logging
- Firebase Authentication (Email/Password)
- Firestore role-based security rules
- User activity logging (login, logout, actions)

---

## Technologies Used

- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Firebase Authentication
- **Database:** Firebase Cloud Firestore
- **Hosting (Optional):** Firebase Hosting

---

## Project Folder Structure

project-folder/
└── public/
├── login.html
├── register.html
├── user.html
├── admin.html
├── staff.html
│
├── css/
│ ├── login.css
│ ├── register.css
│ ├── user.css
│ ├── admin.css
│ └── staff.css
│
├── js/
│ ├── firebaseConfig.js
│ ├── auth.js
│ ├── user.js
│ ├── admin.js
│ ├── staff.js
│ ├── logout.js
│ └── logger.js
│
└── assets/
└── images/
└── bg.jpg


---

## Firebase Configuration

1. Create a Firebase project
2. Enable **Email/Password Authentication**
3. Create a **Firestore Database**
4. Copy Firebase configuration into `firebaseConfig.js`
5. Set Firestore security rules for role-based access

---

## Firestore Database Structure

### users
```json
{
  "name": "User Name",
  "email": "user@gmail.com",
  "role": "user | admin | staff",
  "createdAt": "timestamp"
}

services
{
  "name": "Service Name",
  "description": "Service Description",
  "createdAt": "timestamp"
}

applications
{
  "userId": "UID",
  "serviceId": "SERVICE_ID",
  "status": "Pending | Approved | Rejected",
  "appliedAt": "timestamp"
}

logs
{
  "userId": "UID",
  "action": "LOGIN | LOGOUT | APPLY_SERVICE",
  "timestamp": "timestamp"
}

How to Run the Project
Clone or download the project
Open the project in VS Code
Use Live Server to run login.html
Register a user
Assign roles (admin, staff) manually in Firestore
Login and test all modules
Security Implementation
Role-based authentication
Firestore security rules
Restricted access to admin and staff operations
Secure logout functionality
Future Enhancements
Aadhaar-based authentication
File upload support
SMS / Email notifications
Application tracking system
Analytics dashboard

Conclusion

The Digital E-Gram Panchayat System improves transparency, efficiency, and accessibility of rural governance services by leveraging modern web technologies and cloud infrastructure.

Author

[Ajinkya Vijay Dhomne]

Institution

[Dr.Ambedkar Institute Management Studies & Research / RTMNU]

Academic Year

2023 – 2025
