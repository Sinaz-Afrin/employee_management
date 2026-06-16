# Employee Management System

A full-stack web application to manage employee records.

## Tech Stack

- **Frontend:** React.js
- **Backend:** Node.js + Express.js
- **Database:** MySQL

## Features

- Add, Edit, Delete employees
- Search employees by name
- Sort by Name or Salary
- Pagination (5 records per page)
- Input validation on frontend and backend
- Success/Error toast notifications
- Proper HTTP status codes and error handling

## Project Structure

```
employee-management/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/employeeController.js
│   │   ├── middleware/validate.js
│   │   └── routes/employeeRoutes.js
│   │   └── index.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmployeeForm.js
│   │   │   └── EmployeeTable.js
│   │   ├── services/api.js
│   │   └── App.js
│   └── package.json
└── database/
└── schema.sql
```

## Prerequisites

- Node.js v18+
- MySQL 8.0+

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd employee-management
```

### 2. Database Setup

- Open MySQL Workbench
- Run the script at `database/schema.sql`
- This creates the `employee_db` database and `employees` table

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=employee_db
PORT=5000

Then start the backend:

```bash
npm run dev
```

Backend runs at: `http://localhost:5000`

### 4. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/employees | Get all employees (supports ?search, ?sortBy, ?sortOrder, ?page, ?limit) |
| GET | /api/employees/:id | Get employee by ID |
| POST | /api/employees | Create new employee |
| PUT | /api/employees/:id | Update employee |
| DELETE | /api/employees/:id | Delete employee |

## API Request Body (POST / PUT)

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "department": "Engineering",
  "salary": 75000
}
```

## Database Schema

```sql
CREATE TABLE employees (
  employee_id   INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL UNIQUE,
  department    VARCHAR(100) NOT NULL,
  salary        DECIMAL(10,2) NOT NULL CHECK (salary >= 0),
  created_date  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
