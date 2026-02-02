# ✅ Kanban Task Management Board

A full-stack **Kanban Task Management Board** built using:

- **React.js** (Frontend)
- **React DnD** (Drag & Drop)
- **Bootstrap** (UI)
- **Node.js + Express.js** (Backend REST API)
- **MongoDB + Mongoose** (Database)
- **JWT Authentication** (Secure Login/Register)

---

## 🚀 Features

✅ User Authentication (Register / Login) using JWT  
✅ Protected Routes (Board is accessible only after login)  
✅ Kanban Columns:
- To Do
- In Progress
- Done  

✅ Drag & Drop tasks between columns (updates status automatically)  
✅ Create new tasks  
✅ Edit tasks (title, description, status)  
✅ Delete tasks  
✅ Tasks are stored per-user in MongoDB  
✅ Search tasks by title/description  
✅ Filter tasks by status  
✅ Toast Notifications (Success/Error messages)  
✅ Loading Spinner for API calls  

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router DOM
- Bootstrap
- Axios
- React DnD
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs (password hashing)
- jsonwebtoken (JWT)

---

## 📁 Project Structure

kanban-task-board/
│
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── server.js
│ ├── seed.js
│ └── .env
│
└── frontend/
├── src/
│ ├── api/
│ ├── components/
│ ├── pages/
│ ├── App.js
│ ├── index.js
│ └── dndTypes.js
└── package.json


---

## 🔐 Sample User Credentials (Seeded)

After running seed script:

✅ Email: `demo@gmail.com`  
✅ Password: `123456`

---

## ⚙️ Backend Setup (Node + Express + MongoDB)

### 1️⃣ Go to backend folder
```bash
cd backend
2️⃣ Install dependencies
npm install
3️⃣ Create .env file
Inside backend/.env

PORT=5000
MONGO_URI=mongodb://localhost:27017/kanban-board
JWT_SECRET=supersecretkey123

4️⃣ Run backend
npm run dev
Backend runs on:

✅ http://localhost:5000

🌱 Seed Sample User & Tasks
Run:

cd backend
npm run seed
This will insert:

✅ 1 demo user
✅ Sample Kanban tasks

🌐 Frontend Setup (React + Bootstrap)

1️⃣ Go to frontend folder
cd frontend
2️⃣ Install dependencies
npm install

3️⃣ Run frontend
npm start
Frontend runs on:

✅ http://localhost:3000

🔗 API Routes
✅ Auth Routes
Method	Route	Description
POST	/api/auth/register	Register new user
POST	/api/auth/login	Login user and get JWT
✅ Task Routes (Protected)
Method	Route	Description
GET	/api/tasks	Get all tasks for logged-in user
POST	/api/tasks	Create a new task
PUT	/api/tasks/:id	Update task (title/status/etc.)
DELETE	/api/tasks/:id	Delete task
✅ How Drag & Drop Works
Tasks are draggable using React DnD

Dropping a task into a column updates its status in MongoDB

Board refreshes automatically after update

✅ Deliverables Included
✅ Interactive Kanban Board
✅ JWT Authentication
✅ Drag & Drop Tasks
✅ CRUD Features
✅ MongoDB persistence per user
✅ Seed script for demo user + tasks
✅ README (this file)

