# Docker Setup Instructions

## Prerequisites
- Docker installed on your system
- Docker Compose installed

## Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd react-js-assessment
   ```

2. **Run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Manual Docker Build (Alternative)

### Build Backend
```bash
cd server
docker build -t react-assessment-backend .
docker run -p 5000:5000 react-assessment-backend
```

### Build Frontend
```bash
cd ..
docker build -t react-assessment-frontend .
docker run -p 3000:3000 react-assessment-frontend
```

## Default Login Credentials
- Username: `admin`
- Password: `admin123`

## Stopping the Application
```bash
docker-compose down
```

## Troubleshooting
- If ports are in use, modify the ports in docker-compose.yml
- Ensure Docker daemon is running
- Check logs: `docker-compose logs`