#!/bin/bash

# Restaurant Reservation System - İlk Kurulum Scripti
# Bu script sadece ilk kurulumda bir kez çalıştırılmalıdır

set -e  # Hata durumunda dur

echo "🍽️  Restaurant Reservation System - Kurulum Başlatılıyor..."
echo ""

# Renkli çıktı için
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 1. MySQL veritabanını kontrol et ve kur
echo -e "${YELLOW}📦 Adım 1/3: MySQL Veritabanı Kurulumu${NC}"

# MySQL'in çalışıp çalışmadığını kontrol et
if ! command -v mysql &> /dev/null; then
    echo -e "${RED}❌ MySQL bulunamadı! Lütfen MySQL'i yükleyin.${NC}"
    exit 1
fi

# Veritabanının zaten var olup olmadığını kontrol et
DB_EXISTS=$(mysql -u root -p"${MYSQL_PASSWORD:-}" -e "SHOW DATABASES LIKE 'restaurantdb';" 2>/dev/null | grep -c "restaurantdb" || echo "0")

if [ "$DB_EXISTS" -eq "1" ]; then
    echo -e "${GREEN}✓ Veritabanı zaten mevcut.${NC}"
    read -p "Veritabanını yeniden kurmak ister misiniz? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "Veritabanı yeniden kuruluyor..."
        mysql -u root -p"${MYSQL_PASSWORD:-}" < database.sql 2>/dev/null || {
            echo -e "${YELLOW}Şifre gerekli, lütfen MySQL root şifrenizi girin:${NC}"
            mysql -u root -p < database.sql
        }
        echo -e "${GREEN}✓ Veritabanı başarıyla kuruldu!${NC}"
    fi
else
    echo "Veritabanı kuruluyor..."
    mysql -u root -p"${MYSQL_PASSWORD:-}" < database.sql 2>/dev/null || {
        echo -e "${YELLOW}Şifre gerekli, lütfen MySQL root şifrenizi girin:${NC}"
        mysql -u root -p < database.sql
    }
    echo -e "${GREEN}✓ Veritabanı başarıyla kuruldu!${NC}"
fi

echo ""

# 2. npm install
echo -e "${YELLOW}📦 Adım 2/3: Bağımlılıklar Yükleniyor${NC}"
if [ ! -d "node_modules" ]; then
    npm install
    echo -e "${GREEN}✓ Bağımlılıklar başarıyla yüklendi!${NC}"
else
    echo -e "${GREEN}✓ node_modules zaten mevcut.${NC}"
    read -p "Bağımlılıkları yeniden yüklemek ister misiniz? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        npm install
        echo -e "${GREEN}✓ Bağımlılıklar başarıyla yüklendi!${NC}"
    fi
fi

echo ""

# 3. .env.local kontrolü
echo -e "${YELLOW}📦 Adım 3/3: Environment Variables Kontrolü${NC}"
if [ -f ".env.local" ]; then
    echo -e "${GREEN}✓ .env.local dosyası mevcut.${NC}"
else
    echo -e "${RED}❌ .env.local dosyası bulunamadı!${NC}"
    echo "Lütfen .env.local dosyasını oluşturun:"
    echo ""
    echo "DB_HOST=localhost"
    echo "DB_PORT=3306"
    echo "DB_USER=root"
    echo "DB_PASSWORD=\"your_password\""
    echo "DB_NAME=restaurantdb"
    exit 1
fi

echo ""
echo -e "${GREEN}✅ Kurulum tamamlandı!${NC}"
echo ""
echo "🚀 Projeyi başlatmak için:"
echo "   npm run dev"
echo ""
echo "📖 Tarayıcıda açın:"
echo "   http://localhost:3000 (veya terminal'de gösterilen port)"
echo ""

