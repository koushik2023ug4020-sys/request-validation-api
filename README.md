# Request Validation API
A RESTful API built using Node.js and Express for managing support tickets.

The application provides endpoints for creating, retrieving, updating, and deleting tickets. It uses custom Express middleware to validate incoming requests before they reach the route handlers. Centralized error handling is also implemented to handle unexpected server errors consistently.
Tech Stack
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
- `.gitignore` – Specifies files excluded from Git.
- `package.json` – Project dependencies and scripts.
- `package-lock.json` – Locks dependency versions.
- `README.md` – Project documentation.


# API Overview
The API exposes the following endpoints:
Method	Endpoint	Description
POST	/api/ticket	Create a ticket
GET	/api/ticket	Retrieve all tickets
PUT	/api/ticket/:id	Update a ticket
DELETE	/api/ticket/:id	Delete a ticket

# Request Validation
The validation middleware checks incoming ticket data before processing the request.

The following validations are applied:
1. Title and description are required.
2. Both fields must be strings.
3. Empty and whitespace-only values are rejected.
4. Leading and trailing whitespace is removed.
5. Priority must be one of low, medium, or high.
6. If priority is not provided, it defaults to medium.
Invalid requests return an appropriate 400 Bad Request response.

# Error Handling
A centralized error-handling middleware manages unexpected errors across the application.

The API uses appropriate HTTP status codes, including 200, 201, 400, 404, and 500, depending on the request outcome.

# Installation and Execution
Clone the repository and install the dependencies.

git clone