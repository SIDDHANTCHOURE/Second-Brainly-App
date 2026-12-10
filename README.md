# Second Brainly 🧠

**Your personal knowledge management platform, powered by AI.**

Second Brainly is a full-stack application that helps you save, organize, manage, and retrieve your digital knowledge in one place. Instead of losing useful information across different platforms, you can build your own personal knowledge library and use AI to find relevant information through natural language.

## ✨ Features

- **Save Content:** Store notes, links, YouTube videos, and Twitter posts.
- **Organize Knowledge:** Manage saved content using tags and bookmarks.
- **AI-Powered Search:** Find relevant saved information using natural language queries.
- **AI Chatbot:** Ask questions about your saved knowledge and receive contextual answers.
- **Content Sharing:** Share your personal brain with others.
- **Authentication:** Secure signup and signin using JWT authentication.
- **Password Recovery:** Reset passwords through email OTP verification.
- **Responsive Dashboard:** Manage your saved knowledge through an organized interface.

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT
- Zod

### AI Integration
- Groq – AI-powered responses
- Voyage AI – Text embeddings and semantic search
- MongoDB Vector Search – Retrieve relevant saved content

### Other Tools
- Docker
- Docker Compose
- Brevo – OTP email delivery
- Git & GitHub

## 🏗️ Project Architecture

The application consists of three main services:

1. **Frontend:** React application responsible for the user interface.
2. **Backend:** Express API responsible for authentication, content management, and AI integration.
3. **Database:** MongoDB stores users, saved content, and related information.

Docker Compose is used to run the application services together.

## 📁 Project Structure

```text
Second-Brainly-app/
│
├── week-15-1-BrainlyB/
│   ├── src/
│   ├── Dockerfile
│   └── package.json
│
├── week-15-2-BrainlyF/
│   └── vite-project/
│       ├── src/
│       ├── Dockerfile
│       └── package.json
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Docker Desktop
- MongoDB (if running without Docker)

### Installation

Clone the repository:

```bash
git clone https://github.com/SIDDHANTCHOURE/Second-Brainly-App.git
```

Navigate into the project:

```bash
cd Second-Brainly-App
```

Install backend dependencies:

```bash
cd week-15-1-BrainlyB
npm install
```

Install frontend dependencies:

```bash
cd ../week-15-2-BrainlyF/vite-project
npm install
```

### Environment Variables

Configure the required environment variables before running the application.

Backend environment variables include:

```env
MONGO_URI=
JWT_PASSWORD=
GROQ_API_KEY=
VOYAGE_API_KEY=
BREVO_API_KEY=
BREVO_SENDER_EMAIL=
```

Never commit real credentials or API keys to GitHub.

### Run with Docker

From the project root, configure the environment variables required by Docker Compose and run:

```bash
docker compose up --build
```

## 🔮 Future Improvements

- Improve AI-powered knowledge retrieval.
- Add more content integrations.
- Improve user experience and performance.
- Add additional knowledge management features.

## 👨‍💻 Author

**Siddhant Choure**

GitHub: [SIDDHANTCHOURE](https://github.com/SIDDHANTCHOURE)

---

If you find this project interesting, feel free to explore the repository!
