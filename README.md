# 🩸 Blood Donor Management System

A web-based blood donor management system built for CityCare Hospital. The system allows hospital admins to manage donor records and users to search for donors by name, blood group, or city.

## Tech Stack

- **Frontend:** HTML, CSS, Bootstrap 5, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** bcrypt password hashing

## Features

- Role-based login (Admin / User)
- Admin can add and delete donor records
- Users can search donors by name, blood group, or city
- Responsive UI with Bootstrap

## Project Structure

```
blood-donor-management-system/
├── frontend/
│   ├── login.html
│   ├── admin.html
│   ├── user.html
│   ├── script.js
│   └── style.css
├── models/
│   └── donor.js
├── server.js
├── package.json
└── .gitignore
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/) running locally

### Installation

```bash
# Clone the repository
git clone https://github.com/eeshasaulat04/blood-donor-management-system.git
cd blood-donor-management-system

# Install dependencies
npm install

# Start the server
npm start
```

Then open your browser and go to: `http://localhost:3000/login.html`

### Default Login Credentials

| Role  | Username | Password  |
|-------|----------|-----------|
| Admin | admin    | admin123  |
| User  | user     | user123   |

## Screenshots

> Admin Dashboard — add and manage donor records  
> User Dashboard — search donors by blood group or city
