# DraftFlow

DraftFlow is a full-stack collaborative document editor that allows users to create, edit, share, and import documents through a modern web interface.

## Features

### Authentication

* JWT-based authentication
* Secure login flow
* Protected routes

### Document Management

* Create documents
* Rename documents
* Edit document content
* Persist documents in database
* Reopen existing documents

### Rich Text Editing

* Bold
* Italic
* Underline
* Headings
* Bullet Lists
* Numbered Lists

### Sharing

* Document ownership
* Share documents with other users
* Separate owned and shared documents

### File Import

Supported file types:

* `.txt`
* `.md`

Uploaded files are converted into editable documents.

### Persistence

* SQLite database
* Prisma ORM
* Documents remain available after refresh

### Validation

Request validation using Zod.

### Automated Tests

Implemented using:

* Vitest
* Supertest

## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* React Router
* Axios
* Tiptap

### Backend

* Node.js
* Express
* Prisma
* SQLite
* JWT
* Multer
* Zod

## Project Structure

server/
client/

## Setup

### Backend

```bash
cd server
npm install

npx prisma generate
npx prisma migrate dev
npx prisma db seed

npm run dev
```

Create `.env`:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="super-secret-key"
```

### Frontend

```bash
cd client

npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

Backend runs on:

```text
http://localhost:3001
```

## Running Tests

```bash
cd server

npm test
```

## Future Improvements

* Real-time collaboration
* Version history
* Comments
* PostgreSQL migration
* User registration
* Cloud deployment
* Improved UI/UX
