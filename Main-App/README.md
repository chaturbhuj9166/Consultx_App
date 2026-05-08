# ConsultX Attendance App

Modern employee attendance punch in / punch out app built with Expo React Native and a Node.js + Express + MongoDB backend.

## Project Structure

```text
consultx/
  backend/
    src/
      config/
      middleware/
      models/
      routes/
      utils/
      server.js
  frontend/
    src/
      api/
      components/
      context/
      navigation/
      screens/
      services/
      utils/
```

## Backend Setup

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Update `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/consultx_attendance
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=30d
```

### MongoDB Atlas

1. Create a MongoDB Atlas account and cluster.
2. Create a database user.
3. Add your IP address in Network Access.
4. Copy the connection string into `MONGODB_URI`.
5. Keep the database name as `consultx_attendance` or change it in the URI.

## Frontend Setup

```bash
cd frontend
npm install
copy .env.example .env
npm start
```

Update `frontend/.env`:

```env
EXPO_PUBLIC_API_URL=http://YOUR_LOCAL_IP:5000/api
```

For Android emulator use `http://10.0.2.2:5000/api`. For a physical phone, use your computer's LAN IP address.

## API Endpoints

- `POST /api/login`
- `POST /api/punchin`
- `POST /api/punchout`
- `GET /api/attendance-history`

## Test Login

The backend creates or reuses a user by username and password. Use any username and a password with at least 4 characters.
