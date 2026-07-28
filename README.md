# 🚚 Last Mile Delivery Tracker

A full-stack MERN application for managing last-mile delivery operations. The system enables administrators to manage deliveries, assign drivers, monitor delivery status, and view operational statistics through an interactive dashboard.

## 🌐 Live Demo

- **Frontend:** https://last-mile-delivery-tracker-red.vercel.app/
- **Backend API:** https://lastmiledeliverytracker.onrender.com/

---

## 📖 Project Overview

Last Mile Delivery Tracker is a logistics management system developed using the MERN stack. It helps administrators efficiently manage deliveries and drivers through a clean and responsive dashboard.

---

## ✨ Features

### 🔐 Authentication
- Secure Login
- JWT Authentication
- Protected Routes
- Role-Based Access Control

### 🚛 Driver Management
- Add Driver
- Edit Driver
- Delete Driver
- View Driver Availability

### 📦 Delivery Management
- Create Delivery
- Edit Delivery
- Delete Delivery
- Assign Driver
- Track Delivery Status

### 📊 Dashboard
- Total Deliveries
- Pending Deliveries
- Assigned Deliveries
- In Transit Deliveries
- Delivered Deliveries
- Delivery Analytics Chart
- Recent Deliveries

### 🔎 Additional Features
- Search Deliveries
- Filter by Status
- Pagination
- Responsive UI

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Icons
- React Toastify
- SweetAlert2

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcrypt

### Deployment
- Vercel
- Render
- MongoDB Atlas

---

## 📂 Project Structure

```text
LastMileDeliveryTracker
│
├── client
│   ├── src
│   ├── components
│   ├── pages
│   ├── services
│   └── ...
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   └── ...
│
└── README.md
```

---

## 🚀 Installation

### Clone the repository

```bash
git clone https://github.com/khushi7505/LastMileDeliveryTracker.git
```

### Install frontend

```bash
cd client
npm install
npm run dev
```

### Install backend

```bash
cd server
npm install
npm start
```

---

## 🔑 Environment Variables

### Backend (.env)

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

For deployment, update `VITE_API_URL` to your deployed backend URL:

```env
VITE_API_URL=https://lastmiledeliverytracker.onrender.com/api
```

---

## 📸 Screenshots

### Login Page

_Add screenshot here_

### Dashboard

_Add screenshot here_

### Drivers Management

_Add screenshot here_

### Deliveries Management

_Add screenshot here_

---

## 🔮 Future Improvements

- Customer Management
- Delivery History Timeline
- Email Notifications
- Export Reports
- Performance Analytics

---

## 👩‍💻 Author

**Khushi Gupta**

- GitHub: https://github.com/khushi7505

---

## ⭐ If you like this project

If you found this project useful, please consider giving it a ⭐ on GitHub.