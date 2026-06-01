# SoloTravel AI — Your Personal AI Travel Companion

SoloTravel AI is a premium, startup-quality MERN stack application designed specifically for solo budget travelers. Positioned as **Wanderlog + Gemini AI + Solo Travel Intelligence**, it combines rich planning utilities with deep artificial intelligence recommendation engines, budget optimizations, area safety scores, crowd forecasts, and memory journal logging.

Unlike traditional tourism boards, SoloTravel AI uses a highly **trip-centric database schema**, binding day schedules, expenses, weather, and hostel discoveries directly into a single traveler's `Trip` document.

---

## Technical Stack & Architecture

- **Frontend**: React (Vite), Tailwind CSS, Framer Motion (premium animations), React Router, Axios, Chart.js (financial statistics analytics).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB & Mongoose.
- **Authentication**: Secure JWT (JSON Web Tokens) with client-side headers injection interceptors.
- **AI Core**: Google Gemini AI (Phase 2).

---

## Scalable Folder Architecture

```
vanter/
├── backend/
│   ├── config/          # Mongoose database connections
│   ├── controllers/     # Authentication & Trip controllers
│   ├── middleware/      # Auth JWT guards & Error boundary handlers
│   ├── models/          # Trip-centric schemas (User, Trip, etc.)
│   ├── routes/          # REST route declarations
│   ├── scratch/         # Verification tests and scripts
│   ├── server.js        # Express application bootloader
│   └── .env             # Configurations (Local default)
└── frontend/
    ├── src/
    │   ├── components/  # Sleek Navbar, Collapsible Sidebar
    │   ├── context/     # Global AuthContext session stores
    │   ├── pages/       # Landing, Login, Register, Dashboard views
    │   ├── services/    # Axios base API interceptors
    │   ├── App.jsx      # Core layouts & Route protectors
    │   ├── index.css    # Premium CSS design system tokens
    │   └── main.jsx     # Virtual DOM mounter
    ├── vite.config.js   # Dev configuration & proxy settings
    └── tailwind.config.js # Glassmorphism colors & styles definitions
```

---

## 6-Phase Roadmap & Status

### [ACTIVE] Phase 1: Foundation, Auth & Dashboard
- [x] Express API backend with structured directories and global error wrappers.
- [x] Secured JWT Authentication & User profile registration with travel styles.
- [x] Wanderlog-inspired embedded Mongoose database models.
- [x] Collapsible Glassmorphism Sidebar, Navbar, and layout switcher.
- [x] Immersive SaaS Landing page and interactive registration step-wizard.
- [x] Cockpit Dashboard with custom "Plan New Trip" write modal and dynamic Chart.js financial diagrams.

### [PENDING] Phase 2: AI Itinerary & Trip Management
- Itinerary generation via Gemini AI, local weather bindings, day customization interface, and trip saves.

### [PENDING] Phase 3: Budget Food, Hostels & Maps
- Street food finders (filters under ₹100), solo-rated hostel collections, and Google Maps API route navigation.

### [PENDING] Phase 4: Expense Tracker & Budget Optimizer
- Segmented transaction ledger and AI-driven travel thrift optimization suggestions.

### [PENDING] Phase 5: Solo AI Assistant & Safety Center
- Gemini-powered interactive travel bot, scam databases, and hospital/police mapping directories.

### [PENDING] Phase 6: Reviews, Journals & Analytics
- Markdown travel memories with photo links, community ratings, and historical spending dashboards.

---

## Complete API Documentation

All headers must supply JSON formats. Protected endpoints require authorization header: `Authorization: Bearer <JWT_Token>`.

### Authentication Routes (`/api/auth`)

#### 1. Register User
- **Method & URL**: `POST /api/auth/register`
- **Access**: Public
- **Body Parameters**:
  ```json
  {
    "name": "Alex Mercer",
    "email": "alex@solotravel.ai",
    "password": "my_secure_password",
    "country": "Germany",
    "age": 27,
    "travelStyle": "Solo Explorer",
    "interests": ["Beaches", "Food Tourism"],
    "budgetPreference": "Medium"
  }
  ```
- **Response**: `{ success: true, token: "...", user: { ... } }`

#### 2. Sign In User
- **Method & URL**: `POST /api/auth/login`
- **Access**: Public
- **Body Parameters**:
  ```json
  {
    "email": "alex@solotravel.ai",
    "password": "my_secure_password"
  }
  ```
- **Response**: `{ success: true, token: "...", user: { ... } }`

#### 3. Fetch User Profile
- **Method & URL**: `GET /api/auth/profile`
- **Access**: Protected (JWT required)
- **Response**: `{ success: true, user: { ... } }`

#### 4. Update User Profile
- **Method & URL**: `PUT /api/auth/profile`
- **Access**: Protected (JWT required)
- **Body Parameters** (Optional): `name`, `country`, `age`, `travelStyle`, `interests`, `budgetPreference`, `password`
- **Response**: `{ success: true, user: { ... } }`

### Trip-Centric Routes (`/api/trips`)

#### 1. Create a New Trip
- **Method & URL**: `POST /api/trips`
- **Access**: Protected (JWT required)
- **Body Parameters**:
  ```json
  {
    "title": "Backpacking Across Goa Beaches",
    "destination": "Goa, India",
    "startDate": "2026-06-15",
    "endDate": "2026-06-20",
    "budget": 12000,
    "travelStyle": "Backpacker",
    "interests": ["Beaches", "Food Tourism"]
  }
  ```
- **Response**: `{ success: true, trip: { ... } }` (Generates embedded empty day plans automatically).

#### 2. Fetch User Trips
- **Method & URL**: `GET /api/trips`
- **Access**: Protected (JWT required)
- **Response**: `{ success: true, trips: [ ... ] }`

#### 3. Fetch Single Trip Details
- **Method & URL**: `GET /api/trips/:id`
- **Access**: Protected (JWT required)
- **Response**: `{ success: true, trip: { ... } }`

#### 4. Update Trip Elements
- **Method & URL**: `PUT /api/trips/:id`
- **Access**: Protected (JWT required)
- **Body Parameters** (Optional): `title`, `destination`, `budget`, `notes` (Wanderlog markdown), `itinerary`, `savedPlaces`, `hotels`, `restaurants`, `expenses`, `weatherInfo`, `aiRecommendations`
- **Response**: `{ success: true, trip: { ... } }`

#### 5. Delete Trip
- **Method & URL**: `DELETE /api/trips/:id`
- **Access**: Protected (JWT required)
- **Response**: `{ success: true, message: "Trip deleted successfully" }`

---

## Launching Local Dev Servers

### 1. Database Setup
Ensure you have a local MongoDB daemon running, or customize the `MONGODB_URI` inside `backend/.env`.
```bash
# Start local MongoDB (Windows command example)
mongod --dbpath "C:\data\db"
```

### 2. Launch Backend
```bash
cd backend
npm install
npm run dev
# Server boots at http://localhost:5000
```

### 3. Launch Frontend
```bash
cd frontend
npm install
npm run dev
# Dev-server loads at http://localhost:3000 (proxies /api to 5000)
```
