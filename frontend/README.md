# Propitious Home Finder - Frontend

A modern property rental platform built with Next.js, TypeScript, and Tailwind CSS.

## User Roles

The application supports two main user types:

### 🏠 Tenant (User)
- **Purpose**: People looking to rent or buy properties
- **Features**:
  - Browse and search properties
  - Make bookings and reservations
  - View booking history
  - Communicate with property owners
  - Save favorite properties

### 🏢 Host
- **Purpose**: Property owners wanting to list and rent out their properties
- **Features**:
  - List and manage properties
  - Handle booking requests
  - View booking analytics
  - Communicate with potential tenants
  - Manage property availability

## Signup Flow

### 1. Role Selection
Users can choose their role during signup:
- **Find a Home**: For tenants looking to rent/buy properties
- **List Property**: For hosts wanting to rent out their properties

### 2. Account Creation
- Full name
- Email address
- Password (with confirmation)
- Role assignment

### 3. Post-Signup Experience
- **Tenants**: Redirected to property browsing
- **Hosts**: Redirected to property listing dashboard

## Navigation

The navigation adapts based on user role:

### For Tenants:
- Home
- Properties (browse/search)
- Messages
- My Bookings
- Profile

### For Hosts:
- Home
- Properties (browse/search)
- Messages
- My Properties
- Add Property
- Profile

## Key Features

### Authentication
- Email/password registration and login
- Role-based access control
- JWT token authentication
- Protected routes

### Property Management
- Property listing and management (hosts)
- Property browsing and search (tenants)
- Image upload and management
- Amenity management

### Booking System
- Booking creation and management
- Booking status tracking
- Cancellation handling
- Payment integration

### Communication
- In-app messaging between tenants and hosts
- Notification system
- Email notifications

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context
- **Authentication**: JWT tokens
- **UI Components**: Custom components with Lucide icons
- **HTTP Client**: Axios

## Project Structure

```
frontend/
├── src/
│   ├── app/                 # Next.js app router pages
│   │   ├── auth/           # Authentication pages
│   │   ├── host/           # Host-specific pages
│   │   ├── properties/     # Property-related pages
│   │   └── ...
│   ├── components/         # Reusable components
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API services
│   ├── types/             # TypeScript type definitions
│   └── utils/             # Utility functions
├── public/                # Static assets
└── ...
```

## API Integration

The frontend communicates with the backend API for:
- User authentication and management
- Property CRUD operations
- Booking management
- Messaging system
- File uploads

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
