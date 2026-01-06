
# Restaurant Table Reservation System

A luxury, dark & gold-themed restaurant reservation system built with Next.js 14, Tailwind CSS, and Shadcn/UI.

## 🎨 Design System

- **Theme**: Ultra-Luxury, Dark & Gold, Moody Aesthetic
- **Background**: Deep Rich Black (`#050505`)
- **Accent Color**: Metallic Gold (`#D4AF37`, `#C5A059`)
- **Typography**: 
  - Headings: Playfair Display (Serif)
  - Body: Inter (Sans-serif)

## 🗄️ Database Schema Mapping

The reservation form maps directly to your SQL database schema:

### Customer Table Fields
- `FirstName` → First Name input
- `LastName` → Last Name input
- `Phone` → Phone input
- `Email` → Email input

### Reservation Table Fields
- `ReservationDateTime` → Date picker + Time select (combined)
- `NumberOfPeople` → Number of Guests input
- `TableID` → Table selection dropdown
- `Note` → Special Request textarea

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- MySQL server installed and running

### Quick Start (İlk Kurulum)

**Sadece ilk seferinde çalıştırın:**
```bash
./setup.sh
```

Bu script otomatik olarak:
- ✅ MySQL veritabanını kurar
- ✅ Bağımlılıkları yükler (`npm install`)
- ✅ `.env.local` dosyasını kontrol eder

### Running the Application

**Projeyi başlatmak için:**
```bash
npm run dev
```

**Tarayıcıda açın:**
- [http://localhost:3000](http://localhost:3000) (veya terminal'de gösterilen port)

### Manual Installation (Alternatif)

Eğer `setup.sh` kullanmak istemiyorsanız:

1. **Set up the database:**
   ```bash
   mysql -u root -p < database.sql
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **`.env.local` file is already included** in the repository with the database credentials configured. No additional setup needed!

4. **Run the development server:**
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
rest_db/
├── app/
│   ├── api/                # API routes for database
│   │   ├── menu-categories/
│   │   ├── customers/
│   │   ├── tables/
│   │   ├── menu-items/
│   │   ├── reservations/
│   │   ├── orders/
│   │   └── order-items/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Landing page
│   └── globals.css         # Global styles & theme
├── components/
│   ├── reservation-form.tsx # Main reservation form component
│   ├── table-viewer.tsx    # Database table viewer
│   └── ui/                 # Shadcn/UI components
├── lib/
│   ├── db.ts               # MySQL database connection
│   ├── data.ts             # Mock data (fallback)
│   └── utils.ts            # Utility functions
├── database.sql            # MySQL database schema
├── setup.sh                # İlk kurulum scripti
├── .env.local              # Database credentials (included in repository)
└── package.json
```

## 🔌 Database Integration

The application is now fully integrated with MySQL database! All API routes are set up and ready to use.

### Database Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **`.env.local` file is already included** in the repository with the database credentials configured. No additional setup needed!

3. **Make sure your MySQL database is running** and the `restaurantdb` database exists with all tables from `restaurant_database.sql`

### API Endpoints

All endpoints are available at `/api/`:
- `GET /api/menu-categories` - Get all menu categories
- `GET /api/customers` - Get all customers
- `GET /api/tables` - Get all tables
- `GET /api/menu-items` - Get all menu items
- `GET /api/reservations` - Get all reservations
- `POST /api/reservations` - Create new reservation (calls `sp_create_reservation`)
- `GET /api/orders` - Get all orders
- `GET /api/order-items` - Get all order items

### Reservation Form

The reservation form automatically:
1. Checks if customer exists by email
2. Creates new customer if needed
3. Calls `sp_create_reservation` stored procedure
4. Updates table status to 'Reserved'

## 🎯 Features

- ✅ Multi-section form (Guest Details + Reservation Details)
- ✅ Date and time picker
- ✅ Dynamic table filtering based on guest count
- ✅ Glassmorphism design with backdrop blur
- ✅ Fully responsive design
- ✅ Form validation
- ✅ Database schema-aligned field mapping

## 🛠️ Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Shadcn/UI** (Radix UI components)
- **Lucide Icons**

## 📝 Notes

- See `instructions_for_access.md` for detailed setup instructions on other computers.
- All form fields are mapped exactly to your database schema.
- The application uses MySQL database with stored procedures for reservations.

## 🔗 Repository

GitHub: https://github.com/aleynakiran/restaurant_reservation

