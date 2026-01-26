# Backend Deployment Rehberi

Bu rehber, expo-cdtp-backend projesini cloud servislere deploy etmek için adımları içerir.

## Seçenek 1: Railway (Önerilen)

### Adımlar:

1. **Railway hesabı oluştur**
   - [railway.app](https://railway.app) adresine git
   - GitHub ile giriş yap

2. **Yeni proje oluştur**
   - "New Project" butonuna tıkla
   - "Deploy from GitHub repo" seçeneğini seç
   - `expo-cdtp-backend` repository'sini seç

3. **Otomatik deployment**
   - Railway otomatik olarak Node.js projesini algılar
   - `package.json` dosyasını okur ve `npm install` + `npm start` çalıştırır
   - Deployment otomatik başlar

4. **URL'i al**
   - Deployment tamamlandıktan sonra, proje sayfasında URL görünecek
   - Örnek: `https://expo-cdtp-backend-production.up.railway.app`
   - Bu URL'i kopyala

5. **Mobil uygulamaya ekle**
   - `expo-cdtp/config/api.ts` dosyasını aç
   - `API_BASE_URL` değişkenini Railway URL'i ile güncelle:
   ```typescript
   export const API_BASE_URL = 'https://expo-cdtp-backend-production.up.railway.app';
   ```

## Seçenek 2: Render

### Adımlar:

1. **Render hesabı oluştur**
   - [render.com](https://render.com) adresine git
   - Ücretsiz hesap oluştur

2. **Yeni Web Service oluştur**
   - "New +" butonuna tıkla
   - "Web Service" seçeneğini seç
   - GitHub repository'sini bağla

3. **Ayarları yapılandır**
   - **Name**: `expo-cdtp-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free (veya ücretli plan)

4. **Deploy et**
   - "Create Web Service" butonuna tıkla
   - Deployment başlar (birkaç dakika sürebilir)

5. **URL'i al ve mobil uygulamaya ekle**
   - Render otomatik olarak bir URL verir
   - Örnek: `https://expo-cdtp-backend.onrender.com`
   - Bu URL'i `config/api.ts` dosyasına ekle

## Seçenek 3: Heroku

### Adımlar:

1. **Heroku CLI kurulumu**
   ```bash
   npm install -g heroku
   ```

2. **Heroku'ya giriş yap**
   ```bash
   heroku login
   ```

3. **Heroku projesi oluştur**
   ```bash
   cd expo-cdtp-backend
   heroku create expo-cdtp-backend
   ```

4. **Deploy et**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

5. **URL'i al**
   - Heroku otomatik olarak bir URL verir
   - Örnek: `https://expo-cdtp-backend.herokuapp.com`
   - Bu URL'i `config/api.ts` dosyasına ekle

## Environment Variables (Opsiyonel)

Eğer farklı bir port kullanmak isterseniz:

1. Railway/Render/Heroku dashboard'a git
2. "Environment Variables" veya "Config Vars" bölümüne git
3. `PORT` değişkenini ekle (genellikle otomatik ayarlanır)

## Test

Deployment sonrası test etmek için:

```bash
# Health check
curl https://your-backend-url.railway.app/api/health

# Sensor data gönder (test)
curl -X POST https://your-backend-url.railway.app/api/sensor-data \
  -H "Content-Type: application/json" \
  -d '{"sensorData": {"heartRate": 75, "timestamp": 1234567890}, "alarms": []}'

# Sensor data al
curl https://your-backend-url.railway.app/api/sensor-data
```

## Notlar

- **Railway**: Ücretsiz tier'da aylık 500 saat verir, otomatik HTTPS sağlar
- **Render**: Ücretsiz tier'da 15 dakika inaktiflikten sonra uyku moduna geçer (ilk istek yavaş olabilir)
- **Heroku**: Artık ücretsiz tier yok, ücretli plan gerekir
- Tüm servisler otomatik HTTPS sağlar
- Backend URL'i mobil uygulamaya eklendikten sonra yeni bir build almanız gerekir

## Sorun Giderme

### Backend'e bağlanamıyorum
- URL'in doğru olduğundan emin olun
- HTTPS kullanıldığından emin olun (HTTP çalışmayabilir)
- Backend'in çalıştığından emin olun (health check endpoint'ini test edin)

### CORS hatası
- Backend'de CORS zaten aktif (`cors` middleware kullanılıyor)
- Eğer hala sorun varsa, `index.js` dosyasında CORS ayarlarını kontrol edin

### Deployment başarısız
- `package.json` dosyasının doğru olduğundan emin olun
- `npm start` komutunun çalıştığından emin olun
- Logları kontrol edin (Railway/Render/Heroku dashboard'da)




