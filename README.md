# Expo CDTp Backend

Backend server for expo-cdtp mobile app. Handles sensor data and alarms between two phones.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Start server:
```bash
npm start
```

Server will run on `http://localhost:3000` (or PORT from .env)

## API Endpoints

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": 1234567890,
  "uptime": 123.45
}
```

### POST /api/sensor-data
Receive sensor data from Phone 1.

**Request Body:**
```json
{
  "sensorData": {
    "heartRate": 75,
    "accelX": 0.5,
    "accelY": -0.2,
    "accelZ": 9.8,
    "movement": "active",
    "timestamp": 1234567890,
    "battery": 85
  },
  "alarms": [
    {
      "id": "alarm_123",
      "type": "fall",
      "message": "Düşme tespit edildi!",
      "timestamp": 1234567890,
      "acknowledged": false
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "timestamp": 1234567890,
  "message": "Veri başarıyla kaydedildi"
}
```

### GET /api/sensor-data
Get latest sensor data (for Phone 2).

**Response:**
```json
{
  "data": {
    "heartRate": 75,
    "accelX": 0.5,
    "accelY": -0.2,
    "accelZ": 9.8,
    "movement": "active",
    "timestamp": 1234567890,
    "battery": 85
  },
  "timestamp": 1234567890
}
```

### GET /api/alarms
Get alarms (for Phone 2).

**Query Parameters:**
- `since` (optional): Timestamp - only return alarms after this time

**Response:**
```json
{
  "alarms": [
    {
      "id": "alarm_123",
      "type": "fall",
      "message": "Düşme tespit edildi!",
      "timestamp": 1234567890,
      "acknowledged": false
    }
  ],
  "total": 1,
  "lastCheck": 1234567890
}
```

### GET /api/status
Get server status.

**Response:**
```json
{
  "hasSensorData": true,
  "alarmsCount": 5,
  "lastUpdate": 1234567890,
  "uptime": 123.45
}
```

## Cloud Deployment

### Railway

1. Create account at [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Select this repository
4. Railway will auto-detect Node.js and deploy
5. Get the URL (e.g., `https://expo-cdtp-backend.railway.app`)

### Render

1. Create account at [render.com](https://render.com)
2. New → Web Service
3. Connect GitHub repository
4. Build command: `npm install`
5. Start command: `npm start`
6. Get the URL

### Heroku

1. Create account at [heroku.com](https://heroku.com)
2. Install Heroku CLI
3. Run:
```bash
heroku create expo-cdtp-backend
git push heroku main
```

## Notes

- Data is stored in-memory (will be lost on server restart)
- For production, consider adding a database (MongoDB, PostgreSQL)
- CORS is enabled for all origins (restrict in production)




