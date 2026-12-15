
# 🧠 Second Brainly

<div align="center">

### Your Personal AI-Powered Knowledge Management Platform

Save it. Organize it. Search it. Ask your knowledge anything.

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://second-brainly-app-psi.vercel.app)

</div>

---

## 📖 Overview

Second Brainly is a full-stack, AI-powered personal knowledge
management platform that helps users capture, organize,
retrieve, and share information from a single dashboard.

Users can save YouTube videos, Twitter/X posts, documents,
and web links, organize them using tags and bookmarks,
and retrieve relevant information through instant keyword
search or an AI-powered knowledge assistant.

The application integrates Retrieval-Augmented Generation
(RAG) to generate answers based on users' saved knowledge.

---

## 🌐 Live Demo

Second Brainly is deployed on Vercel and available online.

**Live Website:** [Launch Second Brainly](https://second-brainly-app-psi.vercel.app)

---

## 📑 Table of Contents

- [Live Demo](#-live-demo)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Application Architecture](#-application-architecture)
- [AI Workflow](#-ai-workflow)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Screenshots](#-screenshots)
- [Security](#-security)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

---

## ✨ Features

### 📚 Knowledge Management

- Save YouTube videos, Twitter/X posts, documents,
  and web links.
- Organize saved content using custom tags.
- Bookmark important notes for quick access.
- Filter content by category.
- Preview YouTube videos and embedded Twitter/X posts.
- Read saved documents through a dedicated preview modal.
- Delete unwanted content.

### 🔍 Instant Search

- Search saved notes in real time.
- Search by title, description, tags, content type,
  document content, and URL.
- Case-insensitive keyword matching.
- Search within selected content categories.
- Ctrl + K keyboard shortcut for quick access.
- Clear search and empty-state handling.
- Client-side filtering without additional API requests.

### 🤖 AI-Powered Knowledge Assistant

- Ask natural-language questions about saved knowledge.
- Retrieve relevant notes using semantic search.
- Generate vector embeddings using Voyage AI.
- Perform similarity search using MongoDB Atlas Vector Search.
- Generate context-aware responses using Groq.
- Display relevant saved notes alongside AI-generated answers.

### 🔐 Authentication and Account Management

- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Email OTP-based password recovery.
- Password reset functionality.
- Protected user dashboard.

### 🔗 Content Sharing

- Generate public links for saved knowledge.
- Share your personal knowledge collection with others.
- Access shared content through a public page.

---

## 🛠 Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt |
| Input Validation | Zod |
| AI Generation | Groq API |
| Embeddings | Voyage AI |
| Vector Search | MongoDB Atlas Vector Search |
| Email Service | Brevo |
| Containerization | Docker, Docker Compose |
| Deployment | Vercel |
| Version Control | Git, GitHub |

---

## 🏗 Application Architecture

```mermaid
flowchart TD
    U[User] --> F[React Frontend - Vercel]
    F --> B[Express REST API - Vercel]
    B --> A[Authentication]
    B --> D[(MongoDB Atlas)]
    B --> V[Voyage AI]
    B --> G[Groq API]
    B --> E[Brevo Email Service]
    D --> S[Atlas Vector Search]
    S --> B
```

The frontend communicates with the Express backend through
REST APIs. MongoDB stores user accounts, saved content,
and vector embeddings.

The backend handles authentication, content management,
password recovery, content sharing, and AI-powered retrieval.

Both the frontend and backend are deployed independently
on Vercel and communicate over HTTPS.

---

## 🧠 AI Workflow

Second Brainly uses Retrieval-Augmented Generation (RAG)
to answer questions using the user's saved knowledge.

```mermaid
flowchart TD
    A[User asks a question] --> B[Generate query embedding]
    B --> C[MongoDB Atlas Vector Search]
    C --> D[Retrieve relevant saved notes]
    D --> E[Build context for AI model]
    E --> F[Groq LLM]
    F --> G[Generate contextual answer]
    G --> H[Display answer and relevant notes]
```

### How it works

1. The user saves content in their personal knowledge base.
2. Voyage AI generates vector embeddings from the content.
3. Embeddings are stored in MongoDB.
4. The user submits a natural-language question.
5. MongoDB Atlas Vector Search retrieves relevant notes.
6. Retrieved information is provided to the Groq model.
7. The generated answer and relevant notes are displayed.

---

## 📁 Project Structure

```text
Second-Brainly-App/
│
├── week-15-1-BrainlyB/           # Express backend
│
├── week-15-2-BrainlyF/
│   └── vite-project/            # React frontend
│
├── screenshots/                 # Application screenshots
│
├── docker-compose.yml           # Container configuration
├── .env.example                 # Environment template
└── README.md                    # Project documentation
```

---

## 🚀 Installation and Setup

### Prerequisites

Before running the application, make sure you have:

- Node.js and npm
- Git
- MongoDB Atlas account
- Groq API key
- Voyage AI API key
- Brevo API key

### 1. Clone the repository

```bash
git clone https://github.com/SIDDHANTCHOURE/Second-Brainly-App.git

cd Second-Brainly-App
```

### 2. Backend Setup

```bash
cd week-15-1-BrainlyB

npm install
```

Create a `.env` file inside the backend directory and
configure the required environment variables.

Start the backend development server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal from the repository root:

```bash
cd week-15-2-BrainlyF/vite-project

npm install
```

Configure the frontend environment variables if required.

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 4. Vector Search Configuration

For AI-powered semantic search, configure a MongoDB Atlas
Vector Search index that matches the application's
embedding field and dimensions.

| Configuration | Value |
|---|---|
| Index Name | vector_index |
| Collection | contents |
| Embedding Field | embedding |
| Embedding Model | voyage-4-large |
| Dimensions | 1024 |

Configure the user ID filter in the vector search index
to support user-specific knowledge retrieval.

### 5. Docker

The repository includes Docker and Docker Compose
configuration for containerized local development.

The frontend and backend are deployed on Vercel,
while Docker provides an alternative local development setup.

MongoDB Atlas is required for the application's
Atlas Vector Search functionality.

---

## ⚙️ Environment Variables

### Backend

Create a `.env` file inside the backend directory:

```env
MONGO_URL=
JWT_PASSWORD=
GROQ_API_KEY=
VOYAGE_API_KEY=
BREVO_API_KEY=
BREVO_SENDER_EMAIL=
FRONTEND_URL=http://localhost:5163
```

### Frontend

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:3000
```

> Never commit actual API keys, passwords, database
> credentials, or `.env` files to GitHub.

---

## ☁️ Deployment

Second Brainly is deployed using Vercel and MongoDB Atlas.

| Service | Platform |
|---|---|
| Frontend Hosting | Vercel |
| Backend Hosting | Vercel |
| Database | MongoDB Atlas |
| Vector Search | MongoDB Atlas Vector Search |
| AI Generation | Groq |
| Embeddings | Voyage AI |
| Transactional Email | Brevo |

### Production URLs

- **Frontend:** [Second Brainly](https://second-brainly-app-psi.vercel.app)
- **Backend:** https://second-brainly-backend.vercel.app

### Deployment Features

- Independent frontend and backend deployments.
- HTTPS-enabled communication.
- GitHub-integrated automatic deployments.
- Environment-based configuration.
- Restricted database user permissions.
- MongoDB connection reuse.
- API rate limiting and daily usage limits.
- Configured CORS for frontend-backend communication.

The application is configured to operate within the
available free-tier service limits for personal portfolio use.

---

## 📸 Screenshots

### Dashboard

Manage and organize your saved knowledge from a
single dashboard.

![Dashboard](./screenshots/Dashboard.png)

---

### AI Knowledge Assistant

Ask questions and retrieve relevant information
from your saved content.

![AI Chatbot](./screenshots/AiChatbot.png)

---

### Add Content

Save new content with titles, descriptions,
categories, and tags.

![Add Content](./screenshots/AddContent.png)

---

### Authentication

| Signup | Signin |
|---|---|
| ![Signup](./screenshots/Signup.png) | ![Signin](./screenshots/Signin.png) |

---

### Password Recovery

#### Forgot Password

![Forgot Password](./screenshots/ForgotPassword.png)

#### OTP Verification

![OTP Verification](./screenshots/VerifyOtp.png)

#### Reset Password

![Reset Password](./screenshots/ResetPassword.png)

---

### Content Sharing

#### Generate Share Link

![Share Link](./screenshots/ShareLink.png)

#### Public Knowledge Page

![Public Brain](./screenshots/PublicLink.png)

---

## 🛡 Security

The application incorporates the following
security mechanisms:

- Password hashing using bcrypt.
- JWT-based user authentication.
- Protected API endpoints.
- Input validation using Zod.
- Email OTP verification.
- OTP expiration and verification attempt limits.
- Password recovery rate limiting.
- Signup and signin rate limiting.
- Content creation rate limiting.
- AI chatbot rate limiting.
- Global daily API usage limits.
- Environment-based secret management.
- Database access restricted to the application database.
- User-specific semantic search.
- Configured CORS policies.
- HTTPS-enabled production deployment.

### External API Usage Protection

To reduce API abuse and excessive resource consumption,
the application implements global daily usage limits.

| External Service | Daily Application Limit |
|---|---|
| Groq API | 50 requests |
| Voyage AI | 100 requests |
| Brevo | 20 email requests |

These application-level limits help control external API
usage and reduce the risk of exceeding free-tier allowances.

---

## 🔮 Future Improvements

### Advanced Search

- [ ] Live search suggestions and dropdown results.
- [ ] Fuzzy search for typo-tolerant results.
- [ ] Highlight matching search keywords.
- [ ] Recent search history.
- [ ] Keyboard navigation through search results.
- [ ] Relevance-based result ranking.
- [ ] Advanced content filtering.

### Application Improvements

- [ ] Improve mobile responsiveness.
- [ ] Add dark mode.
- [ ] Improve loading states and animations.
- [ ] Refactor and simplify application code.
- [ ] Improve error handling.
- [ ] Add automated testing.

### Performance and Deployment

- [x] Complete production deployment.
- [x] Configure HTTPS.
- [x] Configure GitHub-integrated automatic deployment.
- [x] Implement API rate limiting.
- [x] Implement external API usage limits.
- [ ] Improve application performance.
- [ ] Add automated testing to CI/CD workflows.
- [ ] Add application monitoring and logging.

---

## 👨‍💻 Author

**Siddhant Choure**

Full-Stack Developer | Building modern web applications

[![GitHub](https://img.shields.io/badge/GitHub-SIDDHANTCHOURE-181717?style=for-the-badge&logo=github)](https://github.com/SIDDHANTCHOURE)

---

<div align="center">

If you find this project interesting, consider giving
the repository a ⭐.

Built with React, TypeScript, Node.js, MongoDB, and AI.

</div>
