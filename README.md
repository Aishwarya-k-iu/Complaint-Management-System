ResolveIt: Compliant Monitoring System

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application designed to streamline compliant submission, real-time tracking, and administrative lifecycle management. Built with a focus on local database reliability and audit-safe record retention.

🚀 Key Features

Compliant Submission Portal: Clean, validated form interface allowing users to submit reports with specific categories (Water, Electricity, Internet, Infrastructure, Canteen), locations, and priority levels (Low, Medium, High).

Real-Time Interactive Dashboard: Displays active tickets in a responsive table with color-coded priority badges for quick triage.

Dynamic Status Lifecycle: Administrators can update ticket statuses seamlessly between Pending, In Progress, and Resolved.

Audit-Safe Soft Delete: Deleting a record updates its status to "Deleted" in MongoDB rather than permanently erasing it. This hides the ticket from the UI dashboard while preserving the historical record in MongoDB Compass for auditing, accompanied by custom browser confirmation alerts.

🛠️ Tech Stack

Frontend: React.js (v18+), Vite, Tailwind CSS, Axios

Backend: Node.js, Express.js, CORS, Dotenv

Database: MongoDB Community Server, Mongoose ODM

Tools: Visual Studio Code, MongoDB Compass, Git & GitHub

📂 Project Structure

Complaint-Management-System/
├── backend/                # Express.js REST API & Mongoose Models
│   ├── models/             # MongoDB Schema definitions
│   ├── .env                # Environment variables (Port & MongoDB URI)
│   ├── package.json        # Backend dependencies
│   └── server.js           # Entry point for the Node/Express server
├── frontend/               # React + Vite Client Application
│   ├── src/                # React components & Tailwind styling
│   ├── package.json        # Frontend dependencies
│   └── vite.config.js      # Vite configuration
├── .gitignore              # Ignored files (node_modules, .env)
├── build.js                # Build utility script
└── README.md               # Project documentation

⚙️ Installation & Local Setup

Follow these steps to run the project locally on your machine:

Prerequisites

Node.js (v18 or higher)

MongoDB Community Server & MongoDB Compass

Git

1. Clone the Repository

git clone https://github.com/Aishwarya-k-iu/Complaint-Management-System.git
cd Complaint-Management-System


2. Backend Setup

Navigate to the backend directory:

cd backend


Install the required dependencies:

npm install


Create a .env file in the backend/ root folder and add the following configuration:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/complaint_system


Ensure your local MongoDB service is running, then start the backend server:

npm run dev


The server should now be running on http://localhost:5000.

3. Frontend Setup

Open a new terminal window and navigate to the frontend directory:

cd frontend


Install the frontend dependencies:

npm install


Start the Vite development server:

npm run dev


The application will be accessible at http://localhost:5173.

Author
Aishwarya K
GitHub: @Aishwarya-k-iu
