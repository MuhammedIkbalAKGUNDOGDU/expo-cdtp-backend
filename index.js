const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store
let dataStore = {
  sensorData: null,
  alarms: [],
  lastUpdate: null,
};

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: Date.now(),
    uptime: process.uptime()
  });
});

// POST /api/sensor-data - Telefon 1'den veri alır
app.post('/api/sensor-data', (req, res) => {
  try {
    const { sensorData, alarms } = req.body;
    
    console.log('📥 Yeni veri alındı:', {
      sensorData: sensorData ? 'var' : 'yok',
      alarmsCount: alarms?.length || 0,
      timestamp: new Date().toISOString()
    });
    
    // Veriyi store'a kaydet
    if (sensorData) {
      dataStore.sensorData = {
        ...sensorData,
        timestamp: sensorData.timestamp || Date.now()
      };
    }
    
    // Yeni alarmları ekle (duplicate kontrolü ile)
    if (alarms && Array.isArray(alarms)) {
      alarms.forEach(newAlarm => {
        // Aynı ID'ye sahip alarm varsa güncelle, yoksa ekle
        const existingIndex = dataStore.alarms.findIndex(a => a.id === newAlarm.id);
        if (existingIndex >= 0) {
          dataStore.alarms[existingIndex] = newAlarm;
        } else {
          dataStore.alarms.push(newAlarm);
        }
      });
      
      // Son 100 alarmı tut (bellek yönetimi)
      if (dataStore.alarms.length > 100) {
        dataStore.alarms = dataStore.alarms.slice(-100);
      }
    }
    
    dataStore.lastUpdate = Date.now();
    
    res.json({ 
      success: true, 
      timestamp: dataStore.lastUpdate,
      message: 'Veri başarıyla kaydedildi'
    });
  } catch (error) {
    console.error('❌ POST /api/sensor-data hatası:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// GET /api/sensor-data - Telefon 2'ye veri gönderir
app.get('/api/sensor-data', (req, res) => {
  try {
    res.json({ 
      data: dataStore.sensorData,
      timestamp: dataStore.lastUpdate || null
    });
  } catch (error) {
    console.error('❌ GET /api/sensor-data hatası:', error);
    res.status(500).json({ 
      error: error.message 
    });
  }
});

// GET /api/alarms - Telefon 2'ye alarmları gönderir
app.get('/api/alarms', (req, res) => {
  try {
    const { since } = req.query; // Opsiyonel: belirli bir zamandan sonraki alarmlar
    
    let alarms = dataStore.alarms;
    
    // since parametresi varsa, o zamandan sonraki alarmları filtrele
    if (since) {
      const sinceTimestamp = parseInt(since);
      alarms = alarms.filter(alarm => alarm.timestamp > sinceTimestamp);
    }
    
    res.json({ 
      alarms: alarms,
      total: dataStore.alarms.length,
      lastCheck: Date.now()
    });
  } catch (error) {
    console.error('❌ GET /api/alarms hatası:', error);
    res.status(500).json({ 
      error: error.message 
    });
  }
});

// GET /api/status - Genel durum bilgisi
app.get('/api/status', (req, res) => {
  res.json({
    hasSensorData: dataStore.sensorData !== null,
    alarmsCount: dataStore.alarms.length,
    lastUpdate: dataStore.lastUpdate,
    uptime: process.uptime()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Expo CDTp Backend API',
    version: '1.0.0',
    endpoints: [
      'GET /api/health',
      'POST /api/sensor-data',
      'GET /api/sensor-data',
      'GET /api/alarms',
      'GET /api/status'
    ]
  });
});

// Start server
app.listen(PORT, () => {
  console.log('🚀 ========================================');
  console.log('🚀 Backend Server Başlatıldı!');
  console.log('🚀 ========================================');
  console.log(`📡 Port: ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`📡 Health: http://localhost:${PORT}/api/health`);
  console.log('========================================');
});




