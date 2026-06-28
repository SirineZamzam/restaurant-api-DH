# Restaurant Management REST API

A REST API built with Node.js, Express, TypeScript, MongoDB, and Mongoose for managing a restaurant database.

## Technologies Used

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- Express Validator
- Dotenv

## Project Structure

```
src/
│
├── config/
├── controllers/
├── errors/
├── middlewares/
├── models/
├── routes/
├── utils/
├── app.ts
└── server.ts
```

## Installation

Clone the repository.

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGODB_URI=your_connection_string
```

Run the project:

```bash
npm run dev
```

The server runs at:

```
http://localhost:5000
```

---

## API Endpoints

### Customers

- POST /api/customers
- GET /api/customers
- GET /api/customers/:id
- PUT /api/customers/:id
- DELETE /api/customers/:id

### Categories

- POST /api/categories
- GET /api/categories
- GET /api/categories/:id
- PUT /api/categories/:id
- DELETE /api/categories/:id

### Employees

- POST /api/employees
- GET /api/employees
- GET /api/employees/:id
- PUT /api/employees/:id
- DELETE /api/employees/:id

### Menu Items

- POST /api/menu-items
- GET /api/menu-items
- GET /api/menu-items/:id
- PUT /api/menu-items/:id
- DELETE /api/menu-items/:id

### Reservations

- POST /api/reservations
- GET /api/reservations
- GET /api/reservations/:id
- PUT /api/reservations/:id
- DELETE /api/reservations/:id

### Orders

- POST /api/orders
- GET /api/orders
- GET /api/orders/:id
- PUT /api/orders/:id
- DELETE /api/orders/:id

### Order Items

- POST /api/order-items
- GET /api/order-items
- GET /api/order-items/:id
- PUT /api/order-items/:id
- DELETE /api/order-items/:id

## Features

- CRUD operations for all entities
- MongoDB relationships using ObjectId references
- Pagination
- Centralized error handling
- Async error wrapper
- Environment variables
- RESTful API design

## Author

Sirine Zamzam