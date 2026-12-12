# JWT Auth Demo

Express authentication demo: register with bcrypt-hashed passwords, login for a JWT, protected `/me` route.

## Run
```bash
npm install
JWT_SECRET=your-secret npm start
```

## Try
```bash
curl -X POST localhost:3000/register -H 'Content-Type: application/json' -d '{"email":"a@b.com","password":"secret123"}'
curl -X POST localhost:3000/login -H 'Content-Type: application/json' -d '{"email":"a@b.com","password":"secret123"}'
```
Demo only: users are in-memory; use a database in production.
