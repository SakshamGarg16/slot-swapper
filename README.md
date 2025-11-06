# 🌟 Event Swap Platform

A full-stack application that allows users to sign up, manage their event slots, and swap them with other users in a secure and transactional way.

---

## 🚀 Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Transactional event swap logic

### Frontend
- React + Vite
- Context API for Authentication
- Fetch API-based services
- React Router v6

---

## 🧠 Features

- 🔐 **Authentication:** Signup & Login using JWT
- 📅 **Event Dashboard:** View your own events and update status (`SWAPPABLE`, `SWAP_PENDING`, etc.)
- 🛒 **Marketplace:** Browse swappable events from other users and request swaps
- 🔁 **Swap Requests:** View incoming and outgoing swap requests and accept/reject with transactions

---

## 🗂️ Project Structure

```bash
frontend/
  src/
    main.jsx
    App.jsx
    api.js
    contexts/AuthContext.jsx
    pages/
      Signup.jsx
      Login.jsx
      Dashboard.jsx
      Marketplace.jsx
      Requests.jsx
    styles.css

backend/
  src/
    app.js
    routes/
      auth.js
      events.js
      swaps.js
    middleware/
      auth.js
    models/
      User.js
      Event.js
      SwapRequest.js
    config/
      db.js

```

## ⚙️ Setup Guide

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/event-swap-platform.git
cd event-swap-platform
```

### 2. Setup Backend

```bash
cd backend
npm install
```
Create a .env file in the backend directory:

```bash
PORT=5000
MONGO_URI=mongodb://localhost:27017/eventSwapDB
JWT_SECRET=your-secret-key
```
Run the backend server:
```bash
npm run dev
```
### 3. Setup Frontend
```bash
cd frontend
npm install
```

Create a .env file in the frontend directory:

```bash
VITE_API_URL=http://localhost:5000/api
```

Run the frontend application:

```bash
npm run dev
```

Frontend runs on: http://localhost:5173


## 📡 API Endpoints

### 🔐 Auth

| Method | Endpoint       | Body                   | Response                                      |
|--------|----------------|------------------------|-----------------------------------------------|
| POST   | `/auth/signup` | `{ email, password }`  | `{ message: "User created", user }`           |
| POST   | `/auth/login`  | `{ email, password }`  | `{ token, user: { _id, email } }`             |

---

### 📅 Events

| Method | Endpoint             | Auth Required | Description                        |
|--------|----------------------|---------------|------------------------------------|
| GET    | `/events/mine`       | ✅             | Fetch list of events owned by user |
| GET    | `/events/available`  | ✅             | Fetch swappable events from others |

---

### 🔄 Swap Requests

| Method | Endpoint                        | Auth Required | Description                                 |
|--------|----------------------------------|---------------|---------------------------------------------|
| POST   | `/swap-request`                 | ✅             | Create a swap request                       |
| GET    | `/swap-requests/incoming`       | ✅             | Fetch incoming swap requests                |
| GET    | `/swap-requests/outgoing`       | ✅             | Fetch outgoing swap requests                |
| POST   | `/swap-requests/:id/accept`     | ✅             | Accept a swap request (transactional)       |
| POST   | `/swap-requests/:id/reject`     | ✅             | Reject a swap request                       |




## 📝 Workflow

1. **Signup/Login** to get started.
2. View your events via the **Dashboard**.
3. Explore other users’ events via the **Marketplace**.
4. Request swaps by selecting **your slot** and **their slot**.
5. View and respond to requests in the **Requests** page.

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!  
Feel free to open a Pull Request or an Issue to suggest improvements or report bugs.

---

> Let me know if you'd like enhancements like screenshots, badges, or a project structure preview!


