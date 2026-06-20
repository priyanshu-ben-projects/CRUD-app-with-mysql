# SQL CRUD App

A full-stack CRUD (Create, Read, Update, Delete) application built using **Node.js**, **Express.js**, **MySQL**, and **EJS**. This project demonstrates database integration, server-side rendering, RESTful routing, and complete user management functionality.

## Features

- Create new users
- View all users
- Update existing user information
- Delete users
- MySQL database integration
- RESTful routes
- Server-side rendering with EJS
- Responsive and clean UI

## Tech Stack

### Backend

- Node.js
- Express.js
- MySQL

### Frontend

- EJS
- HTML5
- CSS3

### Tools

- Git & GitHub
- Faker.js (for generating sample data)

---

## Project Structure
```
sql-crud-app/
│
├── public/
│   └── css/
│       ├── home.css
│       ├── form.css
│       └── edit.css
│
├── views/
│   ├── edit.ejs
│   ├── form.ejs
│   └── home.ejs
│
├── schema.sql
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```
## Installation

### 1. Clone the repository

```bash
git clone https://github.com/priyanshu-ben-projects/CRUD-app-with-mysql.git
```

### 2. Navigate to project directory

```bash
cd sql-crud-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a MySQL database

Run the SQL script:

```sql
CREATE DATABASE crud_app;

USE crud_app;

CREATE TABLE user (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    password VARCHAR(100)
);
```

### 5. Configure Environment Variables

Create a `.env` file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=crud_app
```

### 6. Start the application

```bash
npm start
```

or

```bash
node app.js
```

The application will run on:

```text
http://localhost:3000
```

## Learning Outcomes

This project helped me understand:

- Express.js routing
- RESTful architecture
- SQL database operations
- MySQL integration with Node.js
- EJS templating
- Form handling and validation
- CRUD application development
- Git and GitHub workflow

## Future Improvements

- User authentication
- Search and filtering
- API version of the application
- Frontend Integration with React

## Author

**Priyanshu Ben**
Currently learning backend development, databases, and preparing to integrate Data Science concepts into future projects.
