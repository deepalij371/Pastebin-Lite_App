# Pastebin-Lite

A modern, full-stack "Pastebin-like" application built with Spring Boot, React, MySQL, and Redis. Share text snippets with optional time-based expiration (TTL) and view count limits.

## 🚀 Features

- **Create Pastes**: Share text content with unique shareable URLs
- **Time-based Expiry (TTL)**: Set expiration time in seconds
- **View Count Limits**: Pastes become unavailable after reaching maximum views
- **Automatic Cleanup**: Expired pastes are automatically marked as unavailable
- **Professional UI**: Modern, responsive interface built with React and Tailwind CSS
- **Deterministic Testing**: Supports `x-test-now-ms` header for automated testing

## 🛠️ Technology Stack

### Backend
- **Java 17** with **Spring Boot 3.2.1**
- **MySQL 8.0** for persistent storage
- **Redis 7** for atomic view counting and caching
- **Maven** for dependency management

### Frontend
- **React 18** with **TypeScript**
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Axios** for API communication
- **React Router** for navigation

## 📋 Prerequisites

- **Java 17** or higher
- **Node.js 18** or higher
- **Docker & Docker Compose** (for MySQL and Redis)
- **Maven** (or use the included Maven wrapper)

## 🏃 Running the Application Locally

### 1. Start Database Services

Start MySQL and Redis using Docker Compose:

```bash
docker-compose up -d
```

This will start:
- MySQL on `localhost:3306`
- Redis on `localhost:6379`

### 2. Start the Backend

Navigate to the backend directory:

```bash
cd backend
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Or use the Maven wrapper:

```bash
./mvnw spring-boot:run    # Linux/Mac
mvnw.cmd spring-boot:run   # Windows
```

The backend will start on `http://localhost:8080`

### 3. Start the Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies (first time only):

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

### 4. Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080/api/healthz

## 📡 API Endpoints

### Health Check
```
GET /api/healthz
```

Returns health status and verifies database/Redis connectivity.

**Response:**
```json
{
  "ok": true
}
```

### Create Paste
```
POST /api/pastes
```

**Request Body:**
```json
{
  "content": "string (required)",
  "ttl_seconds": 60,          // optional, must be >= 1
  "max_views": 5              // optional, must be >= 1
}
```

**Response:**
```json
{
  "id": "abc123",
  "url": "http://localhost:8080/p/abc123"
}
```

### Get Paste (API)
```
GET /api/pastes/:id
```

**Response:**
```json
{
  "content": "string",
  "remaining_views": 4,                      // null if unlimited
  "expires_at": "2026-01-01T00:00:00.000Z"  // null if no TTL
}
```

**Error Response (404):**
```json
{
  "error": "not_found",
  "message": "Paste not found"
}
```

### View Paste (HTML)
```
GET /p/:id
```

Returns HTML page with paste content. Returns 404 page if unavailable.

## 🗄️ Persistence Layer

This application uses a **hybrid persistence strategy**:

1. **MySQL** - Primary data store for paste content and metadata
   - Stores paste ID, content, creation time, expiry time, max views, and status
   - Provides ACID guarantees and durable storage

2. **Redis** - High-performance view counter
   - Stores atomic view counters for pastes with view limits
   - Enables fast, thread-safe view count decrementing
   - Prevents race conditions in concurrent access scenarios

This architecture ensures data persistence across server restarts while maintaining high performance for view counting operations.

## 🧪 Testing with Deterministic Time

For automated testing, the application supports deterministic time via the `x-test-now-ms` header.

**Enable test mode:**

Set the environment variable:
```bash
TEST_MODE=1
```

**Send test requests:**

```bash
curl -H "x-test-now-ms: 1706659200000" \
  http://localhost:8080/api/pastes/abc123
```

The application will use the provided timestamp instead of system time for expiry calculations.

## 🌐 Deployment

### Backend Deployment

The backend can be deployed to platforms supporting Java applications:
- **Render** / **Railway** / **Fly.io** (Docker-based)
- **AWS Elastic Beanstalk**
- **Google Cloud Run**

**Build production JAR:**
```bash
cd backend
mvn clean package
java -jar target/pastebin-lite-1.0.0.jar
```

### Frontend Deployment

The frontend can be deployed to **Vercel**, **Netlify**, or similar platforms:

**Build for production:**
```bash
cd frontend
npm run build
```

The `dist/` folder contains the production-ready static files.

**Deploy to Vercel:**
```bash
npx vercel --prod
```

## 📂 Project Structure

```
Pastebin-Lite/
├── backend/
│   ├── src/main/java/com/pastebinlite/
│   │   ├── config/          # Redis, CORS configuration
│   │   ├── controller/      # REST controllers
│   │   ├── dto/             # Data transfer objects
│   │   ├── exception/       # Custom exceptions & handlers
│   │   ├── model/           # JPA entities
│   │   ├── repository/      # Data access layer
│   │   ├── service/         # Business logic
│   │   └── util/            # TimeProvider for testing
│   ├── src/main/resources/
│   │   ├── templates/       # Thymeleaf HTML templates
│   │   └── application.yml  # Configuration
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── api/             # API client
│   │   ├── pages/           # React pages
│   │   ├── App.tsx          # Main app component
│   │   └── index.css        # Tailwind styles
│   ├── tailwind.config.js
│   └── package.json
└── docker-compose.yml       # MySQL & Redis services
```

## 🎨 Design Decisions

### 1. **Redis for View Counting**
   - Atomic decrement operations prevent race conditions
   - Faster than database updates for high-traffic pastes
   - Counter initialized on paste creation

### 2. **Soft Delete Pattern**
   - Expired pastes are marked with `expired` flag
   - Prevents re-serving expired content
   - Allows for cleanup jobs to remove old data

### 3. **Thymeleaf for HTML Rendering**
   - Server-side rendering for `/p/:id` route
   - Safe content escaping (prevents XSS)
   - Works independently of the React frontend

### 4. **Tailwind CSS for UI**
   - Modern, professional design
   - Gradient backgrounds and glassmorphism effects
   - Responsive layouts
   - Custom color palette

### 5. **TypeScript for Type Safety**
   - Compile-time type checking
   - Better IDE support
   - Reduced runtime errors

## 🔒 Security Considerations

- **XSS Prevention**: Thymeleaf automatically escapes HTML content
- **CORS Configuration**: Controlled via environment variables
- **Input Validation**: Spring Validation annotations on DTOs
- **No Exposed Secrets**: All sensitive data via environment variables

## 📝 Environment Variables

### Backend (`.env` or environment)

```bash
DB_HOST=localhost
DB_PORT=3306
DB_NAME=pastebinlite
DB_USER=root
DB_PASSWORD=password

REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

PORT=8080
BASE_URL=http://localhost:8080
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000

TEST_MODE=0  # Set to 1 for deterministic testing
```

### Frontend (`.env.local`)

```bash
VITE_API_URL=http://localhost:8080
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a take-home assignment demonstrating full-stack development skills.

---

**Note**: This is a demo application. For production use, add authentication, rate limiting, and enhanced security measures.
