# DraftFlow API Documentation

## Authentication

### Login

```http
POST /auth/login
```

Request:

```json
{
  "email": "alice@test.com",
  "password": "password123"
}
```

Response:

```json
{
  "token": "...",
  "user": {
    "id": "...",
    "email": "alice@test.com"
  }
}
```

---

## Documents

### Create Document

```http
POST /documents
```

Headers:

```http
Authorization: Bearer <token>
```

Request:

```json
{
  "title": "Project Notes"
}
```

Response:

```json
{
  "id": "...",
  "title": "Project Notes"
}
```

---

### Get Documents

```http
GET /documents
```

### Get Single Document

```http
GET /documents/:id
```

### Rename Document

```http
PATCH /documents/:id
```

### Update Content

```http
PUT /documents/:id/content
```

---

## Sharing

### Share Document

```http
POST /documents/:id/share
```

Request:

```json
{
  "email": "bob@test.com"
}
```

---

## Upload

### Import File

```http
POST /upload
```

Supported:

* .txt
* .md
