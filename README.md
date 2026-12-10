# 🧠 Second Brainly

\<p align="center">   \<strong>Your Personal AI-Powered Knowledge Management Platform\</strong>   \<br/>   Save it. Organize it. Search it. Ask your knowledge anything. \</p>

\<p align="center"> 
 <img src="https://img.shields.io/badge/React-61DAFB?    style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" /></p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#screenshots">Screenshots</a> •
  <a href="#application-architecture">Architecture</a> 
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#getting-started">Getting Started</a>
</p>
---
<p align="center">
  <img src="screenshots/Dashboard.png"
       alt="Second Brainly Dashboard"
       width="95%" />
</p>

## 📖 About

**Second Brainly** is a full-stack, AI-powered personal knowledge management application designed to help users save, organize, and retrieve useful information in one place.

We often come across valuable information on different platforms, but finding it again later can be difficult.

Second Brainly solves this problem by allowing users to build their own digital knowledge library.

Users can save notes, links, YouTube videos, and Twitter/X posts, organize them using tags and bookmarks, and retrieve relevant information through AI-powered semantic search.

The integrated AI chatbot uses Retrieval-Augmented Generation (RAG) to answer questions based on the user's saved knowledge.

Instead of manually searching through multiple saved resources, users can simply ask a question and receive contextual answers.

## ✨ Features

### 📚 Knowledge Management

- Save notes, links, YouTube videos, and Twitter/X posts.
- Organize saved content in one place.
- Categorize content using tags.
- Bookmark important resources.
- Delete saved content when no longer needed.

### 🤖 AI-Powered Knowledge Retrieval

- Semantic search using vector embeddings.
- Natural language queries.
- AI chatbot that answers questions using saved knowledge.
- Relevant source notes displayed alongside AI responses.
- Context-aware answers using Retrieval-Augmented Generation (RAG).

### 🔐 Authentication & Security

- User registration and login.
- JWT-based authentication.
- Protected API routes.
- Password hashing.
- Email-based OTP password recovery.
- OTP expiration and resend rate limiting.
- Secure password reset flow.

### 🔗 Knowledge Sharing

- Generate public sharing links.
- Share your saved knowledge with others.
- Access shared content through a public view.

### 🎨 User Interface

- Organized dashboard.
- Content filtering by type.
- Bookmark and tag filtering.
- Dedicated AI chatbot interface.
- Responsive application layout.

## 🖼️ Screenshots

### Dashboard
<p align="center">
  <img src="screenshots/Dashboard.png" width="95%" alt="Dashboard" />
</p>

### AI Chatbot
<p align="center">
  <img src="screenshots/AiChatbot.png" width="95%" alt="AI Chatbot" />
</p>

### Content Management
<p align="center">
  <img src="screenshots/AddContent.png" width="48%" alt="Add Content" />
  <img src="screenshots/ShareLink.png" width="48%" alt="Share Dialog" />
</p>

### Public Knowledge Sharing
<p align="center">
  <img src="screenshots/PublicLink.png" width="95%" alt="Public Shared Brain" />
</p>

### Authentication
<p align="center">
  <img src="screenshots/Signin.png" width="48%" alt="Sign In" />
  <img src="screenshots/Signup.png" width="48%" alt="Sign Up" />
</p>

### Password Recovery
<p align="center">
  <img src="screenshots/ForgotPassword.png" width="32%" alt="Forgot Password" />
  <img src="screenshots/VerifyOtp.png" width="32%" alt="OTP Verification" />
  <img src="screenshots/ResetPassword.png" width="32%" alt="Reset Password" />
</p>

## 🧠 How AI-Powered Search Works

Second Brainly uses **Retrieval-Augmented Generation (RAG)** to retrieve relevant information from a user's saved content and generate contextual answers.

### Workflow

1. **Content Collection:** Users save notes, links, and other resources.
2. **Text Processing:** Relevant content is extracted for embedding generation.
3. **Embedding Generation:** Voyage AI converts text into numerical vector representations.
4. **Vector Storage:** Embeddings are stored in MongoDB alongside the associated content.
5. **Semantic Retrieval:** When a user asks a question, the query is converted into an embedding.
6. **Vector Search:** MongoDB Vector Search retrieves relevant saved content.
7. **AI Response:** Retrieved context is passed to Groq to generate a contextual answer.

### RAG Architecture

```mermaid
flowchart TD
    A[User Saves Content] --> B[Backend API]
    B --> C[Extract Text]
    C --> D[Voyage AI Embeddings]
    D --> E[(MongoDB)]

    F[User Asks Question] --> G[Generate Query Embedding]
    G --> H[MongoDB Vector Search]
    E --> H
    H --> I[Retrieve Relevant Notes]
    I --> J[Groq LLM]
    J --> K[Contextual AI Answer]
    K --> L[Frontend Chat Interface]
```

## 🏗️ Application Architecture

The application follows a frontend-backend architecture with a separate database service.

```mermaid
flowchart TB
    U[User]
    F[React + Vite Frontend]
    B[Express + TypeScript Backend]
    DB[(MongoDB)]
    V[Voyage AI]
    G[Groq AI]
    E[Brevo Email Service]

    U <--> F
    F <-->|REST API + JWT| B
    B <--> DB
    B <-->|Embeddings| V
    B <-->|AI Responses| G
    B -->|OTP Emails| E
```

### Main Components

| Component | Responsibility                                        |
| --------- | ----------------------------------------------------- |
| Frontend  | User interface and application interactions           |
| Backend   | Authentication, content management and AI integration |
| MongoDB   | User data, saved content and embeddings               |
| Voyage AI | Text embedding generation                             |
| Groq      | AI-generated contextual responses                     |
| Brevo     | Email delivery for password recovery                  |
| Docker    | Application containerization                          |

## 🛠️ Tech Stack

| Category         | Technologies                    |
| ---------------- | ------------------------------- |
| Frontend         | React, TypeScript, Vite         |
| Backend          | Node.js, Express.js, TypeScript |
| Database         | MongoDB, Mongoose               |
| Authentication   | JWT, bcrypt                     |
| Validation       | Zod                             |
| AI / LLM         | Groq                            |
| Embeddings       | Voyage AI                       |
| Vector Search    | MongoDB Atlas Vector Search     |
| Email Service    | Brevo                           |
| Containerization | Docker, Docker Compose          |
| Version Control  | Git, GitHub                     |

## 📁 Project Structure

```text
Second-Brainly-App/
│
├── week-15-1-BrainlyB/
│   ├── src/
│   │   ├── lib/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── services/
│   │   ├── config.ts
│   │   ├── db.ts
│   │   ├── index.ts
│   │   └── utils.ts
│   │
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
│
├── week-15-2-BrainlyF/
│   └── vite-project/
│       ├── public/
│       ├── src/
│       │   ├── Pages/
│       │   ├── components/
│       │   ├── lib/
│       │   ├── App.tsx
│       │   └── main.tsx
│       │
│       ├── Dockerfile
│       └── package.json
│
├── screenshots/
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

## 🚀 Getting Started

Follow these steps to run Second Brainly locally.

### Prerequisites

Make sure you have installed:

- Node.js 18 or later
- npm
- Git
- Docker Desktop (for containerized setup)
- MongoDB Atlas account or a compatible MongoDB instance

### 1. Clone the Repository

```bash
git clone https://github.com/SIDDHANTCHOURE/Second-Brainly-App.git
```

```bash
cd Second-Brainly-App
```

### 2. Configure Environment Variables

Create your backend environment file:

```bash
cd week-15-1-BrainlyB
```

Copy the example environment file:

```bash
cp .env.example .env
```

Configure the required variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_PASSWORD=your_jwt_secret

GROQ_API_KEY=your_groq_api_key
VOYAGE_API_KEY=your_voyage_api_key

BREVO_API_KEY=your_brevo_api_key
BREVO_SENDER_EMAIL=your_verified_sender_email
```

### 3. Run the Backend

```bash
cd week-15-1-BrainlyB
npm install
npm run dev
```

The backend runs on the configured API port.

### 4. Run the Frontend

Open another terminal:

```bash
cd week-15-2-BrainlyF/vite-project
npm install
npm run dev
```

Open the local frontend URL printed by Vite in your terminal.

## 🐳 Running with Docker

Second Brainly includes Dockerfiles for the frontend and backend, along with a Docker Compose configuration.

Docker Compose is designed to run the application services together.

From the project root:

```bash
docker compose up --build
```

To stop the containers:

```bash
docker compose down
```

To stop containers and remove the MongoDB data volume:

```bash
docker compose down -v
```

**Warning:** The last command deletes the persisted MongoDB container data.

Check your Docker Compose environment variable names and frontend port mapping before running this setup.

## 🔌 API Overview

The backend exposes REST API endpoints for authentication, content management, sharing, and AI-powered search.

| Method | Endpoint                   | Purpose                                |
| ------ | -------------------------- | -------------------------------------- |
| POST   | `/api/v1/signup`           | Register a user                        |
| POST   | `/api/v1/signin`           | Authenticate a user                    |
| POST   | `/api/v1/forgot-password`  | Request password recovery OTP          |
| POST   | `/api/v1/verify-otp`       | Verify recovery OTP                    |
| POST   | `/api/v1/reset-password`   | Reset account password                 |
| GET    | `/api/v1/content`          | Retrieve saved content                 |
| POST   | `/api/v1/content`          | Save new content                       |
| DELETE | `/api/v1/content`          | Delete saved content                   |
| POST   | `/api/v1/brain/share`      | Manage sharing                         |
| GET    | `/api/v1/brain/:shareLink` | Retrieve shared content                |
| POST   | `/api/v1/brain/search`     | AI-powered semantic search and answers |

*Refer to the actual backend route definitions for the complete and current API contract.*

## 🔒 Security Considerations

- Keep sensitive credentials in environment variables.
- Never expose backend API keys in frontend code.
- Protect private routes using JWT authentication.
- Validate incoming user data.
- Hash passwords before storing them.
- Apply expiration and rate limiting to password recovery OTPs.
- Keep database credentials private.

## 🗺️ Future Improvements

- [ ] Improve semantic retrieval accuracy.
- [ ] Add additional content integrations.
- [ ] Improve chatbot response quality.
- [ ] Add more knowledge organization options.
- [ ] Improve application performance.
- [ ] Add automated testing.
- [ ] Complete production deployment.

## 🤝 Contributing

Contributions, suggestions, and feedback are welcome.

If you find an issue or have an idea for improvement, feel free to open an issue or submit a pull request.

## 👨‍💻 Author

**Siddhant Choure**

Full-Stack Developer | Building practical applications and learning scalable software development.

- GitHub: [@SIDDHANTCHOURE](https://github.com/SIDDHANTCHOURE)

---

\<p align="center">   \<strong>Second Brainly 🧠\</strong>   \<br/>   Your knowledge, organized and accessible.   \<br/>\<br/>   If you find this project interesting, consider giving it a ⭐ \</p>
