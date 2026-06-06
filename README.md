# Mini Collaborative Docs

architecture scaffold with React, Express, Prisma, SQLite, sharing, uploads, and tests.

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
