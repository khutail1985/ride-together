# Ride Together - Ride-Sharing Mobile Application

## Overview
A comprehensive ride-sharing platform built with React Native and Expo, designed for the Indian market. The app supports both drivers (offering rides) and riders (booking rides) in a single unified application, with a separate admin panel for management.

## Tech Stack
- **Frontend**: React Native with Expo SDK 54
- **Navigation**: React Navigation 7
- **State Management**: React Context API
- **Data Persistence**: PostgreSQL database + AsyncStorage for local caching
- **Authentication**: Firebase Auth (Phone/OTP)
- **Storage**: Firebase Storage (for document uploads)
- **Styling**: Custom theme system with light/dark mode support

## Project Structure
```
/
├── contexts/           # React contexts (AuthContext)
├── screens/           # All application screens
│   ├── auth/         # Onboarding and authentication screens
│   ├── RiderHomeScreen.tsx
│   ├── DriverHomeScreen.tsx
│   ├── MyRidesScreen.tsx
│   ├── InboxScreen.tsx
│   ├── ProfileScreen.tsx
│   ├── WalletScreen.tsx
│   └── MyVehiclesScreen.tsx
├── navigation/        # Navigation configuration
│   ├── MainTabNavigator.tsx
│   ├── HomeStackNavigator.tsx
│   └── ProfileStackNavigator.tsx
├── components/        # Reusable components
├── constants/         # Theme and design tokens
└── hooks/            # Custom React hooks
```

## Key Features

### MVP Features (Currently Implemented)
1. **User Onboarding**
   - Language selection (English + Indian languages)
   - 3-slide welcome carousel
   - Phone OTP authentication
   - Profile setup with T&C acceptance

2. **Dual-Mode Application**
   - Single app for both Driver and Rider roles
   - Role switcher in Profile tab
   - Dynamic UI based on active role

3. **Driver Features**
   - Vehicle document management
   - Ride publishing (Route + Details tabs)
   - Available seat management
   - Dynamic price recommendations
   - Instant/Manual booking options

4. **Passenger Features**
   - Ride search with filters
   - Search results with driver verification badges
   - Experience tags (New/Experienced/Pro)
   - Instant booking indicator

5. **Wallet System**
   - Driver: Earnings balance + Commission tracking
   - Passenger: Wallet balance + Cashback
   - Transaction history

6. **My Rides**
   - Active, Upcoming, Completed filters
   - Ride cards with route visualization
   - Ride Again feature

7. **Bottom Navigation**
   - Home (Rider search / Driver publish)
   - My Rides
   - Inbox (Messages/Notifications)
   - Profile

### Database Schema
- users: User profiles with role (driver/rider)
- vehicles: Vehicle information and documents
- rides: Published rides with route and pricing
- bookings: Passenger bookings for rides
- ratings: Double-blind rating system
- wallet_transactions: All financial transactions
- documents: Document uploads and verification status

### Design System
- **Primary Color**: #2196F3 (Blue)
- **Success**: #4CAF50 (Green)
- **Error**: #F44336 (Red)
- **Warning**: #FF9800 (Orange)
- **Spacing**: 8, 12, 16, 20, 24px system
- **Border Radius**: 8, 12, 18, 24px system
- **Typography**: System fonts with 5 levels (h1-h4, body, small)

### Current State
- ✅ Complete UI/UX implementation
- ✅ Authentication flow (mock)
- ✅ Navigation structure
- ✅ Design system
- ⏳ Database integration (in progress)
- ⏳ Firebase setup (pending)
- ⏳ Real data persistence (pending)
- ⏳ Admin app (pending)

### Next Steps
1. Integrate Firebase Authentication
2. Create database schema and migrations
3. Implement ride publishing and booking workflows
4. Build document upload system
5. Create admin panel application
6. Add advanced features (Maps, Safety, Payments)

## Environment Variables
- `DATABASE_URL`: PostgreSQL connection string
- `FIREBASE_API_KEY`: Firebase project API key
- `FIREBASE_AUTH_DOMAIN`: Firebase auth domain
- `FIREBASE_PROJECT_ID`: Firebase project ID
- `FIREBASE_STORAGE_BUCKET`: Firebase storage bucket

## Running the Application
```bash
npm run dev
```

The app will be available via:
- **Expo Go**: Scan QR code with Expo Go app
- **Web**: http://localhost:8081

## User Experience Highlights
- Zero-scroll UI for core actions
- Bottom sheet pickers for location/date/time
- Compact form design
- Real-time feedback with toasts
- Verification badges for trust
- Commission transparency for drivers
- Cashback incentives for digital payments
