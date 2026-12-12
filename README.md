# Request Validation API

A RESTful API built using **Node.js** and **Express.js** for managing support tickets.

The application provides endpoints for creating, retrieving, updating, and deleting support tickets. It uses custom Express middleware to validate incoming requests before they reach the route handlers. Centralized error handling ensures that validation errors, malformed JSON requests, and unexpected server errors are returned in a consistent JSON format.

## Features

- Create, retrieve, update, and delete support tickets.
- Custom request validation middleware.
- Required-field and data-type validation.
- Priority validation with a default value.
- Malformed JSON handling.
- Centralized error handling.
- Consistent JSON error responses.
- Automated testing using Jest and Supertest.
- Environment variable configuration.
- Deployment support through Vercel.

## Tech Stack

1. Node.js
2. Express.js
3. JavaScript
4. Jest
5. Supertest
6. dotenv

## Project Structure

```text
request-validation-api/
│
├── src/
│   ├── middleware/
│   │   ├── validateTicket.js
│   │   └── errorHandler.js
│   │
│   ├── repositories/
│   │   └── ticketRepository.js
│   │
│   ├── routes/
│   │   └── ticketRoutes.js
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│   └── ticket.test.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Application Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Returns a welcome message and available API endpoints |
| GET | `/test` | Checks whether the API is running |
| POST | `/api/ticket` | Creates a new support ticket |
| GET | `/api/ticket` | Retrieves all support tickets |
| PUT | `/api/ticket/:id` | Updates an existing ticket |
| DELETE | `/api/ticket/:id` | Deletes an existing ticket |

### Root Welcome Route

The root endpoint (`/`) returns a welcome message and provides a list of available API endpoints.

### Health Check

The `/test` endpoint returns a JSON response indicating that the API is running successfully.

## Request Validation

A custom validation middleware checks incoming ticket data before processing requests.

The following validations are implemented:

1. Title and description are required.
2. Both fields must be strings.
3. Empty and whitespace-only values are rejected.
4. Leading and trailing whitespace is removed.
5. Priority must be one of `low`, `medium`, or `high`.
6. If priority is not provided, it defaults to `medium`.
7. The request body must be a valid JSON object.

Invalid requests are rejected with a `400 Bad Request` response and a descriptive JSON error message.

## Error Handling

A centralized error-handling middleware manages application errors.

The application handles the following cases:

| Error | HTTP Status | Description |
|---|---:|---|
| Validation error | 400 | Invalid or missing ticket fields |
| Malformed JSON | 400 | Invalid JSON request body |
| Ticket not found | 404 | Requested ticket does not exist |
| Unknown route | 404 | Requested endpoint does not exist |
| Internal server error | 500 | Unexpected application error |

Error responses follow a consistent JSON structure:

```json
{
  "success": false,
  "message": "Error description"
}
```

## Sample API Requests and Responses

### 1. Create a Ticket

**Method:** `POST`

**Endpoint:** `/api/ticket`

**Request Body:**

```json
{
  "title": "Login issue",
  "description": "Unable to log in to the application",
  "priority": "high"
}
```

**Expected Response:** `201 Created`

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

### 2. Retrieve All Tickets

**Method:** `GET`

**Endpoint:** `/api/ticket`

Retrieves all tickets currently stored in the application.

**Example Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Login issue",
      "description": "Unable to log in to the application",
      "priority": "high"
    }
  ]
}
```

### 3. Update a Ticket

**Method:** `PUT`

**Endpoint:** `/api/ticket/:id`

Updates an existing ticket using its unique ID. The request body is validated using the same validation middleware.

**Example Request Body:**

```json
{
  "title": "Updated login issue",
  "description": "The login problem is still occurring",
  "priority": "medium"
}
```

**Expected Response:** `200 OK`

The response contains a success status and the updated ticket information.

### 4. Delete a Ticket

**Method:** `DELETE`

**Endpoint:** `/api/ticket/:id`

Deletes an existing ticket using its unique ID.

**Expected Response:** `200 OK`

The response confirms whether the ticket was successfully deleted.

### 5. Invalid Request Example

**Method:** `POST`

**Endpoint:** `/api/ticket`

**Request Body:**

```json
{
  "title": "Login issue",
  "description": "Unable to log in",
  "priority": "urgent"
}
```

**Expected Response:** `400 Bad Request`

```json
{
  "success": false,
  "message": "Priority must be low, medium, or high"
}
```

### 6. Malformed JSON Example

Send an invalid JSON request body:

```json
{
  "title": "Login issue",
  "description":
```

**Expected Response:** `400 Bad Request`

```json
{
  "success": false,
  "message": "Malformed JSON request body"
}
```

## Installation and Execution

### Prerequisites

- Node.js installed on your system.
- npm (Node Package Manager).
- Git.

### 1. Clone the Repository

```bash
git clone https://github.com/koushik2023ug4020-sys/request-validation-api.git
```

### 2. Navigate to the Project Directory

```bash
cd request-validation-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

Example configuration:

```env
PORT=3000
```

The `.env` file is excluded from version control through `.gitignore`. The `.env.example` file provides the required configuration format without exposing local environment settings.

### 5. Start the Application

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

The application runs locally at:

```text
http://localhost:3000
```

## Testing

The project uses **Jest** and **Supertest** for automated API testing.

Run the test suite using:

```bash
npm test
```

The automated tests cover:

- Successful ticket creation.
- Rejection of requests with missing required fields.
- Retrieval of tickets.
- Rejection of invalid priority values.
- Handling of malformed JSON requests.
- Successful ticket updates.
- Successful ticket deletion.
- Handling of deletion requests for non-existing tickets.

The test suite contains eight automated test cases.

## Data Storage and Limitations

The current implementation uses an in-memory JavaScript array in the ticket repository to store ticket information.

Ticket data remains available while the application process retains its memory. However, the data is cleared when the process restarts.

On serverless platforms such as Vercel, different function instances may not share the same in-memory data. Consequently, the application does not guarantee persistent storage across separate serverless invocations.

For production use, integrating a persistent database such as MySQL or PostgreSQL would be a suitable improvement.

## Deployment

The application is deployed using Vercel.

**GitHub Repository:**

https://github.com/koushik2023ug4020-sys/request-validation-api

**Live Prototype:**

https://request-validation-api.vercel.app/

**Useful Live Endpoints:**

- Welcome route: https://request-validation-api.vercel.app/
- Health check: https://request-validation-api.vercel.app/test
- Ticket API: https://request-validation-api.vercel.app/api/ticket

## Future Improvements

- Integrate a persistent database for reliable data storage.
- Add authentication and authorization.
- Introduce pagination and filtering for ticket retrieval.
- Add more comprehensive automated test cases.
- Improve logging and monitoring.

## Conclusion

The Request Validation API demonstrates the implementation of a RESTful support ticket management service using Node.js and Express.js. It includes custom request validation middleware, centralized error handling, CRUD operations, consistent JSON responses, and automated testing.

The project focuses on handling invalid requests reliably and maintaining a clear separation between routes, middleware, and repository logic.