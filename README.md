🏥 Hospital Management System (Backend)

A backend system for managing hospital operations — including appointments, departments, doctors, staff, and patients — built using Node.js, Express, and MongoDB.

🚀 Tech Stack

Node.js (Express)

MongoDB (Mongoose)

JWT Authentication

bcrypt.js for password hashing

dotenv for environment configuration

CORS enabled for frontend integration

⚙️ Project Setup
1️⃣ Clone the repository
git clone https://github.com/yourusername/hms-backend.git
cd hms-backend

2️⃣ Install dependencies
npm install

3️⃣ Create .env file
PORT=5000
MONGO_URI=mongodb://localhost:27017/hospitalDB
JWT_SECRET=supersecret

4️⃣ Run the server
npm run dev


Server runs at ➜ http://localhost:5000

🏗️ Folder Structure
├── controllers/
│   ├── authController.js
│   ├── appointmentController.js
│   ├── doctorController.js
│   └── departmentController.js
│
├── middleware/
│   ├── authMiddleware.js
│
├── models/
│   ├── User.js
│   ├── Appointment.js
│   └── Department.js
│
├── routes/
│   ├── authRoutes.js
│   ├── appointmentRoutes.js
│   ├── doctorRoutes.js
│   ├── departmentRoutes.js
│
├── index.js
└── .env

🔐 Authentication Flow
🧾 Register (Patient)

POST /api/auth/register

{
  "name": "Darshan",
  "email": "darshan@example.com",
  "password": "123456",
  "role": "patient"
}

🔑 Login (All Users)

POST /api/auth/login

{
  "email": "darshan@example.com",
  "password": "123456"
}


Response:

{
  "token": "<JWT_TOKEN>"
}


Use this token in Postman:

Authorization: Bearer <JWT_TOKEN>

🏥 Admin Routes
➕ Create Department

POST /api/departments

{
  "name": "Cardiology",
  "description": "Heart and related care"
}

🔁 Update Department

PUT /api/departments/:id

❌ Delete Department

DELETE /api/departments/:id

👩‍⚕️ Create Doctor / Staff / Sub-Admin

POST /api/auth/register

{
  "name": "Dr. Ahmed",
  "email": "dr.ahmed@example.com",
  "password": "123456",
  "role": "doctor"
}

🧩 Assign Doctor Availability

PUT /api/doctors/:id/availability

{
  "departmentIds": ["6703a0..."],
  "availableSlots": [
    { "day": "Monday", "startTime": "09:00", "endTime": "13:00" },
    { "day": "Wednesday", "startTime": "10:00", "endTime": "15:00" }
  ]
}

👨‍💼 Staff Routes
🗓️ Create Appointment

POST /api/appointments

{
  "patientId": "6703b1...",
  "doctorId": "6703b2...",
  "departmentId": "6703b3...",
  "date": "2025-10-07",
  "startTime": "10:00",
  "endTime": "10:30"
}

🔁 Update Appointment Status

PUT /api/appointments/:id/status

{
  "status": "attended"
}

📅 Get Today’s Appointments

GET /api/appointments/today

✅ Returns all appointments scheduled for today with doctor and patient info.

👨‍⚕️ Doctor Routes
📋 View My Appointments

GET /api/appointments/my

📊 Get Monthly Stats

(Can be extended to group by month)

🧾 Get Patient History

GET /api/patients/history

👤 Patient Routes
🩺 Book Appointment

POST /api/appointments

📅 View Appointment History

GET /api/appointments/my

🔍 Testing in Postman
Step-by-Step Testing Order

1️⃣ Register Admin

/api/auth/register with "role": "admin"

2️⃣ Login as Admin

Copy token

3️⃣ Create Departments

4️⃣ Register Doctor & Staff

5️⃣ Login as Staff

6️⃣ Create Appointments

7️⃣ Check Today’s Appointments

/api/appointments/today

8️⃣ Login as Doctor

/api/appointments/my

9️⃣ Login as Patient

/api/appointments/my

🧪 Example Database (Seed Data)

Optional: create seed.js to add test data

node seed.js

🛠️ Common Issues
Issue	Cause	Fix
Cannot find module '../models/User'	Wrong file name or path	Ensure correct case: models/User.js
[] empty array in /today	No appointments for current date	Create one with today’s date
JWT Error	Missing token	Add Authorization header
📊 Future Enhancements

Automated email/SMS reminders

Doctor leave management

Payment system integration

Admin dashboard with charts (missed vs attended)

👨‍💻 Author

Darshan Kumar
Full Stack Developer | Node.js | React | MongoDB