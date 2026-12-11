# 🧠 Second Brainly

**Your Personal AI-Powered Knowledge Management Platform**

Second Brainly helps you save, organize, share, and search your knowledge in one place. It uses AI-powered semantic search to help you find information from your saved content.

## 1. Features

- **Content Management:** Save YouTube videos, Twitter/X posts, links, and other content.
- **AI Chatbot:** Ask questions about your saved knowledge.
- **Semantic Search:** Find relevant information using AI embeddings.
- **Authentication:** Secure signup and signin using JWT and bcrypt.
- **Password Recovery:** Reset passwords using email OTP verification.
- **Content Sharing:** Generate public links to share your saved content.
- **Organization:** Organize saved content using tags and bookmarks.

## 2. Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Validation | Zod |
| AI Integration | Groq API, Voyage AI |
| Vector Search | MongoDB Atlas Vector Search |
| Email Service | Brevo |
| DevOps | Docker, Docker Compose |
| Version Control | Git, GitHub |

## 3. How the Application Works

Second Brainly uses Retrieval-Augmented Generation (RAG) to answer questions using your saved content.

1. Users save content in their personal knowledge base.
2. Voyage AI generates embeddings from the content.
3. Embeddings are stored in MongoDB.
4. When users ask a question, MongoDB Atlas Vector Search retrieves relevant content.
5. Groq uses the retrieved information to generate an answer.

## 4. Project Structure

```text
Second-Brainly-App/
│
├── week-15-1-BrainlyB/          # Backend
│
├── week-15-2-BrainlyF/
│   └── vite-project/            # Frontend
│
├── screenshots/                 # Application screenshots
│
├── docker-compose.yml
├── .env.example
└── README.md
```

## 5. Installation & Setup

### Prerequisites

- Node.js and npm
- MongoDB
- Groq API key
- Voyage AI API key
- Brevo API key

### Clone the repository

```bash
git clone https://github.com/SIDDHANTCHOURE/Second-Brainly-App.git

cd Second-Brainly-App
```

### Backend Setup

```bash
cd week-15-1-BrainlyB

npm install
```

Create a `.env` file inside the backend folder and configure the required environment variables.

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd week-15-2-BrainlyF/vite-project

npm install
```

Create a `.env` file if needed:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

## 6. Environment Variables

Configure the following variables in your backend `.env` file:

```env
MONGO_URL=
JWT_PASSWORD=
GROQ_API_KEY=
VOYAGE_API_KEY=
BREVO_API_KEY=
BREVO_SENDER_EMAIL=
```

For frontend configuration:

```env
VITE_API_URL=http://localhost:3000
```

**Security:** Never commit actual API keys, passwords, or `.env` files to GitHub.

## 7. Screenshots

### Dashboard
![Dashboard](screenshots/Dashboard.png)

### AI Chatbot
![AI Chatbot](screenshots/AiChatbot.png)

### Add Content
![Add Content](screenshots/AddContent.png)


### Authentication

#### Signup

![Signup Screenshot](./screenshots/Signup.png)

#### Signin

![Signin Screenshot](./screenshots/Signin.png)


### Password Recovery
![Forgot Password](screenshots/ForgotPassword.png)
![OTP Verification](screenshots/VerifyOtp.png)
![Reset Password](screenshots/ResetPassword.png)

### Content Sharing
![Share Link](screenshots/ShareLink.png)
![Public Brain](screenshots/PublicLink.png)

## 8. Future Improvements

- Refine and simplify the application code.
- Improve application performance and user experience.
- Complete production deployment and configuration.

## 9. Author

**Siddhant Choure**

[GitHub Profile](https://github.com/SIDDHANTCHOURE)