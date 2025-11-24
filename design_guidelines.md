# Ride-Together Mobile App Design Guidelines

## Architecture Decisions

### Authentication
**Auth Required** - Multi-user ride-sharing platform with Firebase Authentication
- **Primary Auth**: Mobile Number + OTP (Firebase Auth Phone)
- **OTP Features**: Auto-read (Web OTP API), 30-second resend timer with countdown
- **Profile Setup**: Name, optional email, photo upload with liveness check (must detect human face)
- **Legal Compliance**: T&C checkbox with fraud warning, store acceptance timestamp and IP
- **No SSO**: Use phone-based auth only for Indian market focus

### Navigation Structure
**4-Tab Bottom Navigation** (mandatory per UI_1):
1. **Home** - Ride search (Passenger) / Offer ride (Driver)
2. **My Rides** - Active and past rides
3. **Inbox** - Messages and notifications
4. **Profile** - User settings, wallet, documents

**Separate Admin App** with drawer navigation containing:
- Dashboard, Document Verification, User Management, SOS Monitoring, Commission Tracking

### Information Architecture
**User App Dual-Mode**:
- Single app supports both Driver and Rider roles
- Role switcher in Profile tab (toggle between modes)
- UI adapts based on active role

**Admin App**:
- Supports up to 5 administrators with Firebase role-based access
- Separate authentication from user app

## Screen Specifications

### Onboarding Flow (Stack-Only)
1. **Language Selector**
   - Grid/dropdown with English + Indian regional languages
   - Persist selection for app-wide use

2. **Welcome Screens (3 slides)**
   - Key benefits carousel
   - Skip button in header-right
   - Get Started button at bottom

3. **Phone Auth Screen**
   - Phone number input with country code (+91 default)
   - OTP input screen with auto-read
   - Resend timer: "Resend in 30s" countdown
   - Header: transparent, back button only

4. **Profile Setup**
   - Camera for profile photo with face outline overlay guidance
   - Name input, optional email with password visibility toggle
   - T&C checkbox: "I agree to Terms, including Fraudulent Document Warning"
   - Submit button below form

### Home Tab Screens

#### Passenger Home
- **Layout**: Scrollable form with transparent header
- **Top inset**: headerHeight + Spacing.xl
- **Components**:
  - Search form: From/To/Date bottom sheet triggers (large touch targets)
  - Recent searches list (if exists)
  - Promotional banner (optional)
- **Bottom inset**: tabBarHeight + Spacing.xl

#### Driver Home (Offer Ride)
- **Layout**: Two-tab switcher ("Route" | "Details")
- **Route Tab**:
  - Source/Destination/Stops bottom sheet selectors
  - Date/Time combined bottom sheet
  - **CRITICAL**: Embedded map showing route polyline immediately after source/dest selection
  - Map: Pinch-to-zoom enabled
- **Details Tab**:
  - Vehicle selector (from My Vehicles)
  - Seats available picker
  - Price input with dynamic guidance widget: "Recommended: ₹XXX-₹YYY"
  - Instant/Manual booking toggle (flash icon for instant)
- **Submit**: Floating button at bottom with subtle shadow (offset: {0, 2}, opacity: 0.10, radius: 2)

### My Rides Tab
- **Layout**: Scrollable list
- **Filters**: Active, Upcoming, Completed
- **Card View**: Each ride shows map thumbnail, route, date, price
- **Ride Again**: Context menu option with popup: "Previous occupancy: 3/4 seats. Publish again?"

### Search Results Screen (Passenger)
- **Header**: Non-transparent with back button, filter button (header-right)
- **Top Filters**: Chips for "Price ↑", "Time (Soonest)", "Instant Book Only"
- **Loading**: Skeleton cards during fetch
- **Results**: Card view with:
  - Driver photo + name + "Documents Verified by Admin" green badge
  - Experience tag (New/Experienced/Pro)
  - Top 3 positive rating tags ("Clean Car", "On Time", "Safe Drive")
  - Route summary, price, seats
- **Tap**: Navigate to Ride Details

### Ride Details Screen
- **Layout**: Scrollable with default header
- **Map Section**: Full-width map showing driver's published route polyline (pinch-to-zoom)
- **Driver Info**: Photo, name, rating, verification badge, top tags
- **Route Details**: Stops, time, price breakdown
- **Book Button**: Floating at bottom with shadow

### Driver Documents Screen (My Vehicles)
- **Layout**: Scrollable form
- **Warning Banner**: Top of screen, red background: "Fraudulent documents will result in legal action"
- **Upload Cards**: RC, PUC, DL
  - Smart upload feedback: "Compressing...", "Clear image needed" if blurry
  - Auto-format inputs: "UP32 AB 1234" (auto-spacing, uppercase)
  - Status badge: Pending/Verified/Rejected
- **Submit**: Below form

### Live Ride Tracking Screen
- **Layout**: Map fills screen with overlay widgets
- **Top Widget**: Static ETA display: "ETA: 12 mins"
- **Bottom Sheet**: Ride details (collapsible)
- **Safety Buttons**: 
  - Share Ride Status (standard button)
  - [SOS] button (require triple tap OR press-hold 3s, vibration on activation)
- **Start Ride** (Driver only): Selfie check with face outline overlay, fallback to PIN code entry
- **End Ride**: Geo-fence warning if >100m from destination
- **Pre-ride Confirmation**: Popup 5 mins before: "Confirm you are ready?"

### Rating Screen (Post-Ride)
- **Passenger Version**:
  - 5-star rating
  - Tag selector: Clean Car, Safe Drive, On Time, Polite, Punctual (multi-select)
  - Public review text field
- **Driver Version**:
  - 5-star rating
  - Private comment field
- **Submit**: Below form
- **Double-blind**: Ratings publish when both rate or after 24 hours

### Wallet Screens
- **Passenger Wallet**:
  - Cashback balance (green badge: "Pending Cashback ₹XX" after digital payment)
  - Refunds list
- **Driver Wallet**:
  - Earning Balance (green)
  - Commission Due (red, never negative balance)
  - Withdrawal button
  - Ledger view
- **Receipt**: In-app view with PDF download (show progress bar, completion toast)

### Profile Tab
- **Sections**:
  - Avatar + Name + Edit button
  - Role switcher (Driver/Rider toggle)
  - My Vehicles (Driver only)
  - Wallet
  - Refer & Earn (shows referral code, share button generates auto image card)
  - Settings: Language, Notifications, Password
  - Legal: T&C, Privacy
  - Logout

### Admin App Screens

#### Document Verification
- **Layout**: List of pending documents
- **Card**: User info, document type, image preview
- **Actions**: Verify (green) / Reject (red) buttons
- **Detail View**: Full-screen image with zoom, reason field for rejection

#### SOS Monitoring Dashboard
- **Layout**: Real-time list of active SOS alerts
- **Card**: User info, ride details, location map, time triggered
- **Actions**: Contact user, escalate, resolve

#### User Management
- **Search**: By phone, name, user ID
- **Actions**: Ban/unban user with reason field

## Component Library

### Bottom Sheet Pickers
- **Location Picker**: Current Location button (top), Recent Searches, Google Places autocomplete
- **Date/Time Picker**: Combined view - Calendar (date) + Time slider/picker in single sheet
- **Animation**: Slide up from bottom, backdrop dimming

### Toast Notifications ("Toothpick Toast")
- **Position**: Top of screen, slide down
- **Style**: Compact, single line, auto-dismiss (3s)
- **Types**: Success (green), Error (red), Info (blue)

### Form Inputs
- **All inputs**: Helpful placeholders ("UP32 AB 1234"), formatting hints
- **Password fields**: Toggle visibility icon
- **Number inputs**: Auto-formatting where applicable (spacing, uppercase)

### Cards
- **Ride Cards**: Rounded corners (12px), subtle shadow, white background
- **Document Cards**: Status badge (pending/verified/rejected), upload area

### Buttons
- **Primary**: Solid color, rounded (8px)
- **Floating Action**: Bottom-right or bottom-center, shadow (offset: {0, 2}, opacity: 0.10, radius: 2)
- **Feedback**: Press opacity 0.7

## Design System

### Colors
- **Primary**: Blue (#2196F3) for main actions
- **Success**: Green (#4CAF50) for verification badges, earnings
- **Error**: Red (#F44336) for warnings, commission due
- **Warning**: Orange/Amber for cautions
- **Neutral**: Gray scale for text, backgrounds
- **Tab Bar**: White background, icons use primary color when active

### Typography
- **Headers**: Bold, 20-24px
- **Body**: Regular, 14-16px
- **Captions**: 12px for metadata, timestamps
- **Language Support**: Fonts must support English + Indian regional languages

### Icons
- Use Feather icons from @expo/vector-icons
- System icons for navigation tabs
- Custom icons only for: instant booking (flash), SOS, verified badge

### Spacing
- **Compact UI mandate**: Minimize vertical scroll
- Use standard spacing: 8, 12, 16, 24 (xl)
- Card padding: 16px
- Bottom sheet padding: 20px

### Critical Assets
1. **User Avatars**: 3-5 preset avatars (Indian aesthetic, professional)
2. **Referral Share Card**: Auto-generated with logo, referral code, app name
3. **Map Markers**: Driver location, waypoints, destination
4. **Verification Badge**: Green checkmark icon
5. **App Logo**: For splash, header, share cards

### Accessibility
- Minimum touch target: 44x44px
- Color contrast: WCAG AA compliance
- Haptic feedback: On SOS activation, ride start/end
- Offline banner: "You are offline" at top when disconnected
- Loading states: Skeleton screens, spinners for async actions