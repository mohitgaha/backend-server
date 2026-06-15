# Node.js Backend Server

This is a complete, production-ready Node.js backend server built with Express.js.

## Features

- **Express.js Framework**
- **Security:** Helmet, CORS, Rate Limiting
- **Logging:** Morgan (requests) and Winston (application logs)
- **Environment Variables:** dotenv configuration
- **Validation:** express-validator for incoming data
- **File Uploads:** multer configuration
- **Authentication:** JWT (JSON Web Tokens) middleware included
- **Error Handling:** Centralized error handling and 404 handler
- **Graceful Shutdown:** Handles SIGINT/SIGTERM properly

## Folder Structure

\`\`\`
backend/
├── config/        # Environment and app configuration
├── controllers/   # Route handlers (business logic)
├── logs/          # Application log files
├── middleware/    # Express middlewares (auth, error handler, logger, etc.)
├── models/        # Data models (In-memory mock included)
├── routes/        # API route definitions
├── scripts/       # Utility scripts
├── tests/         # Test files
├── uploads/       # Directory for uploaded files
├── .env.example   # Example environment variables
├── app.js         # Express app configuration
├── package.json   # Dependencies and scripts
└── server.js      # Server entry point
\`\`\`

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository and navigate to the backend folder:
   \`\`\`bash
   cd backend
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Create your environment file:
   Copy `.env.example` to `.env` and update the values as needed.
   \`\`\`bash
   cp .env.example .env
   \`\`\`

### Running the Server

- **Development mode** (with nodemon auto-restart):
  \`\`\`bash
  npm run dev
  \`\`\`

- **Production mode**:
  \`\`\`bash
  npm start
  \`\`\`

The server will start on port 3000 (or the port defined in your `.env` file).

## API Endpoints

### General
- \`GET /\` - Welcome message
- \`GET /health\` - Health check with uptime

### Users
- \`GET /api/users\` - Fetch all users
- \`POST /api/users\` - Create new user (Requires body: \`name\`, \`email\`, \`password\`)
- \`GET /api/users/:id\` - Fetch single user
- \`PUT /api/users/:id\` - Update user (Protected route example)
- \`DELETE /api/users/:id\` - Delete user (Protected route example)
- \`POST /api/users/:id/avatar\` - Upload user avatar (Protected route, expects multipart/form-data with key \`avatar\`)

*Note: The current User model uses an in-memory data store for demonstration purposes.*
