# 🌿 Green Tracker

**Green Tracker** is a full-stack MERN application designed to help individuals track their eco-friendly activities, earn points, and compete in community challenges. Our mission is to gamify environmental sustainability and encourage users to make a positive impact on the planet.

---

## 🚀 Features

- **Eco-Action Logging**: Log daily sustainable actions like tree planting, recycling, and water conservation.
- **Dynamic Dashboard**: Track your total eco-points, streaks, and current progress with real-time visualizations.
- **Community Leaderboard**: Compete with others and see who's making the biggest impact.
- **Reward System**: Redeem your hard-earned points for virtual or real-world rewards.
- **Secure Authentication**: Robust login and registration system powered by Firebase.
- **Modern UI**: Clean, responsive, and eco-themed interface built with Tailwind CSS.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React.js (Vite)](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context API
- **API Communication**: [Axios](https://axios-http.com/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Authentication**: [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup) & [JWT](https://jwt.io/)
- **Database**: [Firebase Firestore](https://firebase.google.com/docs/firestore)
- **File Uploads**: [Multer](https://github.com/expressjs/multer)

---

## ⚙️ Installation & Setup

To get a local copy up and running, follow these simple steps:

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- A [Firebase Project](https://console.firebase.google.com/)

### 2. Clone the Repository
```bash
git clone https://github.com/your-username/green-tracker.git
cd green-tracker
```

### 3. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` folder and add your credentials:
   ```env
   PORT=5000
   JWT_SECRET=your_jwt_secret
   FIREBASE_PROJECT_ID=your-project-id
   FIREBASE_CLIENT_EMAIL=your-client-email
   FIREBASE_PRIVATE_KEY="your-private-key"
   FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   ```

### 4. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend/` folder:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

---

## 🏃 Running the Application

### Start Backend
In the `backend/` directory:
```bash
npm run dev
```

### Start Frontend
In the `frontend/` directory:
```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`.

---

## 📂 Project Structure
```text
.
├── backend/            # Express server, Firebase config, API routes
├── frontend/           # React application with Vite & Tailwind
├── assets/             # Images and other static files
└── README.md           # Project documentation
```

---

## 🤝 Contributing
Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.

---

## 📧 Contact
Your Name - [your-email@example.com]
Project Link: [https://github.com/your-username/green-tracker](https://github.com/your-username/green-tracker)