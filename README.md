# React JS Assessment

This is my React JS assessment project - a full-stack web application with authentication and product management.

## What I Built

I created a complete web application with:
- Login/logout system with JWT tokens
- User profile page that fetches data from API
- Products listing page with clickable product names
- Individual product detail pages
- Password change functionality
- Proper error handling for 404s and invalid products
- Responsive design that works on mobile

## How to Run

### Using Docker (easiest way)
```bash
docker-compose up --build
```
Then go to http://localhost:3000

### Running locally
Start the backend:
```bash
npm run server
```

Start the frontend (in another terminal):
```bash
npm start
```

## Login Details
- Username: admin
- Password: admin12345

## Tech Stack
- Frontend: React with React Router
- Backend: Node.js with Express
- Authentication: JWT tokens
- Data: JSON files (no database needed)
- Styling: Regular CSS

## Project Structure
- `/src` - React frontend code
- `/server` - Node.js backend API
- `/server/data` - JSON files for users and products

## Features I Implemented
- Authentication with protected routes
- Auto-logout when token expires
- Product listing with search-like table
- Product detail pages with variants and pricing
- Profile management
- Change password functionality
- Error pages for invalid routes/products
- Docker containerization

## API Endpoints
- POST /api/auth/login - Login
- POST /api/auth/logout - Logout
- POST /api/profile - Get user profile
- POST /api/auth/change-password - Change password
- POST /api/products - List all products
- POST /api/products/:id - Get specific product

## Notes
- All data is stored in JSON files for simplicity
- JWT tokens expire after 1 hour
- Images are stored in /public/images
- The app automatically redirects to login when tokens expire