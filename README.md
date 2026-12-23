# Support Ticketing Tool
A tool to create, view and manage support tickets.

## Tech stack
React (Vite). Planned: Node.js, Express, MongoDB.

## Run the frontend
    cd frontend
    npm install
    npm run dev

## Features
- List and create support tickets
- View ticket details
- Update status and priority
- Delete tickets
- Responsive layout

## Run the backend
    cd backend
    npm install
    npm run dev

The API runs on http://localhost:5000

## API endpoints
- POST /api/tickets (create)
- GET /api/tickets (list all)
- GET /api/tickets/:id (get one)
- PUT /api/tickets/:id (update)
- DELETE /api/tickets/:id (delete)

Priority: LOW, MEDIUM, HIGH
Status: OPEN, IN_PROGRESS, RESOLVED
Category: TECHNICAL, BILLING, GENERAL


