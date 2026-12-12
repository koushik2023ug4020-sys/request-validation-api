# Request Validation API

A RESTful API built using Node.js and Express for managing support tickets.

The application provides endpoints for creating, retrieving, updating, and deleting tickets. It uses custom Express middleware to validate incoming requests before they reach the route handlers. Centralized error handling is also implemented to handle unexpected server errors consistently.

# Tech Stack

1. Node.js
2. Express.js
3. JavaScript
4. Jest
5. Supertest
6. dotenv

# Application Structure

## Project Structure

**src/**
- **middleware/**
  - `validateTicket.js` – Validates incoming ticket requests.
  - `errorHandler.js` – Handles unexpected application errors.
- **repositories/**
  - `ticketRepository.js` – Handles ticket data operations.
- **routes/**
  - `ticketRoutes.js` – Defines ticket API endpoints.
- `app.js` – Configures the Express application.
- `server.js` – Starts the server.

**tests/**
- `ticket.test.js` – Tests API endpoints and request validation.

**Root files**
- `.env.example` – Provides an example environment configuration.
- `.gitignore` – Specifies files excluded from Git.
- `package.json` – Project dependencies and scripts.
- `package-lock.json` – Locks dependency versions.
- `README.md` – Project documentation.

# API Overview

The API exposes the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/ticket | Create a ticket |
| GET | /api/ticket | Retrieve all tickets |
| PUT | /api/ticket/:id | Update a ticket |
| DELETE | /api/ticket/:id | Delete a ticket |

# Request Validation

The validation middleware checks incoming ticket data before processing the request.

The following validations are applied:

1. Title and description are required.
2. Both fields must be strings.
3. Empty and whitespace-only values are rejected.
4. Leading and trailing whitespace is removed.
5. Priority must be one of low, medium, or high.
6. If priority is not provided, it defaults to medium.
7. The request body must be a valid JSON object.

Invalid requests return an appropriate 400 Bad Request response.

# Error Handling

A centralized error-handling middleware manages unexpected errors across the application.

The application handles the following errors:

1. Validation errors return 400 Bad Request.
2. Malformed JSON requests return 400 Bad Request.
3. Requests for non-existing tickets return 404 Not Found.
4. Requests to unknown routes return 404 Not Found.
5. Unexpected server errors return 500 Internal Server Error.

All error responses follow a consistent JSON structure containing a success status and an error message.

# Sample API Requests

## 1. Create a Ticket

Method: POST

Endpoint: `/api/ticket`

Request Body:

```json
{
  "title": "Login issue",
  "description": "Unable to log in to the application",
  "priority": "high"
}
```

Expected Response: 201 Created

```json
{
  "success": true,
  "message": "Ticket created successfully",
  "data": {
    "title": "Login issue",
    "description": "Unable to log in to the application",
    "priority": "high",
    "id": 1
  }
}
```

## 2. Retrieve All Tickets

Method: GET

Endpoint: `/api/ticket`

Returns all tickets currently stored in the application.

## 3. Update a Ticket

Method: PUT

Endpoint: `/api/ticket/:id`

Updates an existing ticket using its ID.

## 4. Delete a Ticket

Method: DELETE

Endpoint: `/api/ticket/:id`

Deletes an existing ticket using its ID.

# Installation and Execution

Clone the repository and install the dependencies.

```bash
git clone https://github.com/koushik2023ug4020-sys/request-validation-api.git
```

Navigate to the project directory.

```bash
cd request-validation-api
```

Install the required dependencies.

```bash
npm install
```

Configure environment variables using the `.env.example` file.

```env
PORT=5000
```

Start the application in development mode.

```bash
npm run dev
```

To start the application in production mode:

```bash
npm start
```

# Testing

The project uses Jest and Supertest for automated testing.

Run the test suite using:

```bash
npm test
```

The tests cover ticket creation, retrieval, request validation, updating, and deletion.

# Data Storage

The current implementation uses an in-memory JavaScript array to store ticket information.

Ticket data is maintained while the application process retains its memory. Data is cleared when the application restarts.

On serverless platforms such as Vercel, different function instances may not share the same in-memory data. Therefore, persistent storage is recommended for production use.

# Deployment

GitHub Repository:

https://github.com/koushik2023ug4020-sys/request-validation-api

Live Prototype:

https://request-validation-api.vercel.app/