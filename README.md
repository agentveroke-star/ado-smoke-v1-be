# ADO Smoke Test v1 - Backend API

This is the backend API for the ADO smoke test project. It provides a simple hello endpoint to verify the development pipeline.

## Features

- Express.js server with CORS middleware
- GET `/api/hello` endpoint returning a JSON response
- Request logging with morgan
- Security headers with helmet
- Environment-based configuration

## API Documentation

### GET `/api/hello`

Returns a simple JSON message.

**Response:**
```json
{
  "message": "hello",
  "service": "ado-smoke-v1"
}
```

**Status Codes:**
- 200: Success

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

### Running the Server

#### Development Mode
```bash
npm run dev
```
Server will run on `http://localhost:3001` with hot reload.

#### Production Mode
```bash
npm start
```

### Testing

Run the test suite:
```bash
npm test
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 3001 | Server port |
| NODE_ENV | development | Node environment |
| CORS_ORIGIN | http://localhost:3000 | Allowed origin for CORS |
| LOG_LEVEL | info | Logging level |

## Project Structure

```
backend/
├── src/
│   ├── server.js          # Main server entry point
│   ├── routes/
│   │   └── hello.js       # Hello route definitions
│   ├── controllers/
│   │   └── helloController.js # Hello controller logic
│   └── middleware/
│       └── cors.js        # CORS configuration
├── package.json
├── .env.example
└── README.md
```

## API Testing

You can test the API using curl:

```bash
curl http://localhost:3001/api/hello
```

Expected response:
```json
{"message":"hello","service":"ado-smoke-v1"}
```

## Development

- The server uses nodemon for development with hot reload
- All routes are defined in the `src/routes/` directory
- Controllers contain business logic in `src/controllers/`
- Middleware functions are in `src/middleware/`

## License

MIT
