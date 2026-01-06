# Restaurant Reservation System - Kurulum Talimatları

Bu dosya, projeyi başka bir bilgisayarda çalıştırmak için gereken tüm adımları içerir.

## 📋 Gereksinimler

Projeyi çalıştırmak için aşağıdaki yazılımların yüklü olması gerekir:

1. **Node.js** (v18 veya üzeri)
   - İndirme: https://nodejs.org/
   - Kurulum kontrolü: `node --version` (terminal'de)

2. **MySQL Server** (v8.0 veya üzeri)
   - İndirme: https://dev.mysql.com/downloads/mysql/
   - Kurulum kontrolü: `mysql --version` (terminal'de)

3. **npm** (Node.js ile birlikte gelir)
   - Kurulum kontrolü: `npm --version` (terminal'de)

4. **Git** (opsiyonel, projeyi klonlamak için)
   - İndirme: https://git-scm.com/downloads

---

## 🚀 Kurulum Adımları

### Adım 1: Projeyi Bilgisayara Kopyalayın

**Yöntem A: Git ile (Önerilen)**
```bash
git clone https://github.com/aleynakiran/restaurant_reservation.git
cd restaurant_reservation
```

**Yöntem B: ZIP dosyası olarak**
1. GitHub'dan "Code" → "Download ZIP" ile indirin
2. ZIP'i açın
3. Klasöre gidin

**Yöntem C: USB/Network ile**
1. Tüm proje klasörünü kopyalayın
2. Yeni bilgisayarda uygun bir konuma yerleştirin

---

### Adım 2: İlk Kurulum (Otomatik) ⚡

**En kolay yöntem - setup.sh scriptini kullanın:**

```bash
cd /path/to/restaurant_reservation/rest_db
./setup.sh
```

Bu script otomatik olarak:
- ✅ MySQL veritabanını kurar
- ✅ Bağımlılıkları yükler
- ✅ `.env.local` dosyasını kontrol eder

**Manuel kurulum isterseniz:**

1. **MySQL Server'ın çalıştığından emin olun:**
   ```bash
   # Windows: Services'ten MySQL'i başlatın
   # Mac/Linux: 
   sudo systemctl start mysql
   # veya
   brew services start mysql
   ```

2. **Veritabanını import edin:**
   ```bash
   cd /path/to/restaurant_reservation/rest_db
   mysql -u root -p < database.sql
   ```
   
   - Şifre istenecek, MySQL root şifrenizi girin
   - İşlem başarılı olursa hiçbir hata mesajı görünmez

3. **Veritabanının oluşturulduğunu kontrol edin:**
   ```bash
   mysql -u root -p -e "SHOW DATABASES LIKE 'restaurantdb';"
   ```

---

### Adım 3: Bağımlılıkları Yükleyin

Terminal'de proje klasörüne gidin ve şu komutu çalıştırın:

```bash
cd /path/to/restaurant_reservation
npm install
```

Bu işlem birkaç dakika sürebilir. Tüm paketler `node_modules` klasörüne yüklenecek.

---

### Adım 4: Environment Variables (Çevre Değişkenleri) Kontrolü

**`.env.local` dosyası zaten repository'de mevcut!** 

Eğer dosya yoksa veya değiştirmek isterseniz:

1. **`.env.local` dosyası oluşturun:**
   
   Proje kök dizininde (rest_db klasörü içinde) `.env.local` adında bir dosya oluşturun.

2. **Dosya içeriği:**
   
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD="A.19802002a"
   DB_NAME=restaurantdb
   ```
   
   **Not:** Şifre zaten dosyada mevcut, değiştirmenize gerek yok.

---

### Adım 5: Geliştirme Sunucusunu Başlatın

Terminal'de proje klasöründe:

```bash
npm run dev
```

**Beklenen çıktı:**
```
▲ Next.js 14.2.35
- Local:        http://localhost:3000

✓ Ready in X ms
```

**Not:** Port 3000 kullanımda ise Next.js otomatik olarak 3001, 3002 gibi bir port seçer.

---

### Adım 6: Tarayıcıda Açın

Terminal'de gösterilen port numarasını kullanarak tarayıcıda açın:

```
http://localhost:3000
```

veya terminal'de gösterilen port (örn: `http://localhost:3002`)

---

## ✅ Başarı Kontrolü

Proje başarıyla çalışıyorsa:

1. ✅ Ana sayfada "Luxury Dining" başlığı görünür
2. ✅ 7 adet veritabanı tablosu butonu görünür
3. ✅ Herhangi bir tablo butonuna tıklayınca veriler görünür
4. ✅ "Make Reservation" butonu çalışır

---

## 🔧 Sorun Giderme

### Hata: "Access denied for user 'root'@'localhost'"

**Çözüm:**
- `.env.local` dosyasındaki `DB_PASSWORD` değerini kontrol edin
- MySQL şifrenizin doğru olduğundan emin olun
- Şifreyi tırnak içine almayı deneyin: `DB_PASSWORD="your_password"`

### Hata: "Unknown database 'restaurantdb'"

**Çözüm:**
- `database.sql` dosyasını import ettiğinizden emin olun
- Veritabanının oluşturulduğunu kontrol edin:
  ```bash
  mysql -u root -p -e "SHOW DATABASES;"
  ```

### Hata: "ECONNREFUSED" veya "Cannot connect to MySQL"

**Çözüm:**
- MySQL server'ın çalıştığından emin olun
- `.env.local` dosyasındaki `DB_HOST` ve `DB_PORT` değerlerini kontrol edin
- Windows'ta: Services'ten MySQL servisini başlatın
- Mac/Linux'ta: `sudo systemctl start mysql` veya `brew services start mysql`

### Hata: "Port 3000 is already in use"

**Çözüm:**
- Terminal'de gösterilen farklı portu kullanın (örn: 3001, 3002)
- Veya portu kullanan uygulamayı kapatın:
  ```bash
  # Mac/Linux:
  lsof -ti:3000 | xargs kill -9
  ```

### Hata: "Module not found" veya "Cannot find module"

**Çözüm:**
- `node_modules` klasörünü silin ve yeniden yükleyin:
  ```bash
  rm -rf node_modules
  npm install
  ```

### Veriler görünmüyor / "Failed to fetch data"

**Çözüm:**
1. `.env.local` dosyasının doğru konumda olduğundan emin olun (proje kök dizini)
2. Sunucuyu yeniden başlatın (Ctrl+C, sonra `npm run dev`)
3. Tarayıcı cache'ini temizleyin (Cmd+Shift+R veya Ctrl+Shift+R)
4. Terminal'deki hata mesajlarını kontrol edin

---

## 📁 Proje Yapısı

```
restaurant_reservation/
├── app/                    # Next.js app directory
│   ├── api/               # API routes (database endpoints)
│   ├── page.tsx           # Ana sayfa
│   └── layout.tsx         # Root layout
├── components/            # React components
├── lib/                   # Utilities & database connection
├── public/                # Static files (images)
├── database.sql           # MySQL database schema
├── setup.sh               # İlk kurulum scripti (otomatik)
├── .env.local             # Environment variables (repository'de mevcut)
├── package.json           # Dependencies
└── README.md              # Proje dokümantasyonu
```

---

## 🎯 Hızlı Başlangıç Özeti

### Yöntem 1: Otomatik Kurulum (Önerilen) ⚡

```bash
# 1. Projeyi klonlayın
git clone https://github.com/aleynakiran/restaurant_reservation.git
cd restaurant_reservation/rest_db

# 2. İlk kurulum scriptini çalıştırın (sadece ilk seferinde)
./setup.sh

# 3. Sunucuyu başlatın
npm run dev

# 4. Tarayıcıda açın
# http://localhost:3000 (veya terminal'de gösterilen port)
```

### Yöntem 2: Manuel Kurulum

```bash
# 1. Projeyi klonlayın
git clone https://github.com/aleynakiran/restaurant_reservation.git
cd restaurant_reservation/rest_db

# 2. Veritabanını import edin
mysql -u root -p < database.sql

# 3. .env.local dosyası zaten mevcut (repository'de)

# 4. Bağımlılıkları yükleyin
npm install

# 5. Sunucuyu başlatın
npm run dev

# 6. Tarayıcıda açın
# http://localhost:3000 (veya terminal'de gösterilen port)
```

---

## 📞 Destek

Sorun yaşarsanız:

1. Terminal'deki hata mesajlarını kontrol edin
2. `.env.local` dosyasının doğru olduğundan emin olun
3. MySQL server'ın çalıştığını doğrulayın
4. `npm install` komutunun başarıyla tamamlandığını kontrol edin

---

## 🔒 Güvenlik Notları

- `.env.local` dosyası `.gitignore` içinde, bu yüzden Git'e commit edilmez
- MySQL şifrenizi asla paylaşmayın
- Production ortamında farklı bir MySQL kullanıcısı kullanın (root değil)

---

**Son Güncelleme:** 2025
**Proje Versiyonu:** 0.1.0

