# BFC (Business Facilitation Centre) Application

A comprehensive MERN stack application designed for the Business Facilitation Centre (BFC) to streamline their operations and showcase their impact. This application serves two main purposes: an internal portal for employees to manage data and a public dashboard for stakeholders to view activities and achievements.

## 🚀 Features

### 🏢 Employee Portal
A dedicated interface for BFC employees to log and manage daily operations:
- **Activity Logging**: Record detailed daily activities including:
  - Visits to Government Offices (with specific department selection).
  - Visits to External Agencies and Private Bodies.
  - Direct Assistance to MSMEs (Financial, Capacity Building, Regulatory, etc.).
- **Event Management**: Schedule and track upcoming events, workshops, and seminars.
- **Resource Hub**: Upload and share essential documents, templates, PPTs, and tools.
- **Success Stories**: Document and publish success stories of assisted MSMEs.

### 🌐 Public Dashboard
A user-friendly public-facing page that displays:
- Overview of recent activities performed by BFC.
- Upcoming events and schedules.
- Success stories of MSMEs.
- Access to public resources and tools.

## 🛠️ Tech Stack

- **Frontend**: React.js, Bootstrap, React Bootstrap
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Styling**: Custom CSS, React Icons

## 📂 Project Structure

```
bfcApp/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable forms and UI components
│   │   ├── pages/          # Dashboard pages
│   │   └── ...
│   └── ...
└── server/                 # Node.js Backend
    ├── models/             # Mongoose Database Models
    ├── routes/             # API Routes
    ├── uploads/            # File storage for resources
    └── ...
```

## ⚙️ Setup & Installation

### Prerequisites
- Node.js installed
- MongoDB installed and running locally (or a cloud MongoDB URI)

### 1. Clone the Repository
```bash
git clone https://github.com/tejaGitH/bfcwefcemp.git
cd bfcwefcemp
```

### 2. Backend Setup
Navigate to the server directory and install dependencies:
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory (optional if using defaults):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bfc_app
```
Start the server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal, navigate to the client directory and install dependencies:
```bash
cd client
npm install
```
Start the React application:
```bash
npm run dev
```

## 🔗 Usage
- **Public Dashboard**: Access at `http://localhost:5173/` (default Vite port).
- **Employee Portal**: Click on "Employee Login" or navigate to `http://localhost:5173/employee`.

## 🤝 Contributing
1. Fork the repository.
2. Create a new branch (`git checkout -b feature/YourFeature`).
3. Commit your changes (`git commit -m 'Add some feature'`).
4. Push to the branch (`git push origin feature/YourFeature`).
5. Open a Pull Request.

## 📄 License
This project is licensed under the MIT License.
