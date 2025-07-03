# Propitious Application Enhancement Request

## Project Context
We have an existing Airbnb-style accommodation booking platform called "Propitious" that needs improvements and completion. The application uses a React/Next.js frontend with an Express/PostgreSQL backend. All resources must be completely local with no external dependencies.

## Current Project State
- Basic property CRUD functionality is implemented
- Authentication system started but has issues
- Booking module scaffolded
- Project structure established

## Primary Requirements
1. The application must be named "Propitious" throughout
2. Every page must include a footer with "Powered by Propitious Tech"
3. All resources must be completely local (no Firebase, AWS, etc.)

## Technical Requirements

### Technology Stack
```
Frontend: React.js + Next.js
Styling: Tailwind CSS
State Management: React Context API or Redux
Backend: Express.js
Database: PostgreSQL (self-hosted)
ORM: Prisma or Sequelize
Authentication: Custom JWT-based (local implementation)
Image Storage: Local file system
Deployment: Docker containerization
```

## Tasks to Complete

### 1. Fix Current Issues
```javascript
// This is your highest priority task
// Focus first on fixing authentication issues in auth.controller.ts
// Request bodies may not be parsing correctly
// Add proper error handling throughout the application
```

### 2. Improve and Complete Authentication System
```javascript
// Implement fully local authentication with:
auth.register = async (userData) => {
  // Email verification
  // Secure password hashing with bcrypt
  // JWT token generation
  // Proper error handling
};

auth.login = async (credentials) => {
  // Validate credentials
  // Generate JWT and refresh tokens
  // Session management
};

// Add middleware for route protection
// Implement password reset functionality
// Set up role-based access control
```

### 3. Enhance Property Module
```javascript
// Add filtering, pagination, and sorting
property.list = async (filters, pagination) => {
  // Support price range, property type, amenities filters
  // Implement limit/offset pagination
  // Allow sorting by various criteria
};

// Complete image handling system
property.uploadImages = async (propertyId, images) => {
  // Save images to local file system
  // Create proper directory structure
  // Implement image optimization
};
```

### 4. Complete Booking System
```javascript
// Integrate booking routes in main app
app.use('/api/bookings', bookingRoutes);

// Implement booking availability checking
booking.checkAvailability = async (propertyId, startDate, endDate) => {
  // Verify no conflicting bookings exist
  // Return available dates
};

// Add notification system for bookings
booking.notifyHost = async (bookingId) => {
  // Send notification to property host
  // Track notification status
};
```

### 5. Implement Local Image Storage
```javascript
// Create file system structure for images
const imageStorage = {
  property: 'storage/images/properties/{propertyId}/',
  user: 'storage/images/users/{userId}/',
  temp: 'storage/images/temp/'
};

// Implement image serving middleware
app.use('/images', express.static('storage/images'));

// Create image processing utilities
const processImage = async (originalPath, width, height) => {
  // Resize and optimize images
  // Return path to processed image
};
```

### 6. Set Up Docker Deployment
```dockerfile
# Create Docker configuration
FROM node:18 AS frontend
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend ./
RUN npm run build

FROM node:18 AS backend
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm install
COPY backend ./

# Create docker-compose.yml for easy deployment
version: '3'
services:
  frontend:
    build:
      context: .
      target: frontend
    ports:
      - "3000:3000"
  backend:
    build:
      context: .
      target: backend
    ports:
      - "8000:8000"
  db:
    image: postgres:14
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:
```

### 7. Add Missing UI Components
```jsx
// Implement all remaining UI components based on design reference
const Footer = () => (
  <footer className="py-6 bg-gray-100">
    <div className="container mx-auto">
      <p className="text-center text-gray-600">Powered by Propitious Tech</p>
    </div>
  </footer>
);

// Ensure all pages include the footer component
const Layout = ({ children }) => (
  <>
    <Header />
    <main>{children}</main>
    <Footer />
  </>
);
```

## Development Guidelines

### Code Quality Standards
- Use TypeScript for type safety throughout the application
- Add comprehensive error handling with informative messages
- Create unit tests for critical functionality
- Follow consistent coding style (preferably with ESLint + Prettier)
- Add meaningful comments explaining complex logic

### Database Guidelines
- Use migrations for all schema changes
- Create proper indexes for performance optimization
- Implement data validation at the database level where appropriate
- Set up efficient relationships between tables

### Security Requirements
- Implement CSRF protection
- Add rate limiting for sensitive endpoints
- Validate all user inputs
- Use secure cookie settings
- Implement proper access control checks

## Deliverables
- Improved and completed source code
- Docker Compose configuration for deployment
- Documentation of changes made and issues fixed
- API documentation with Swagger/OpenAPI
- Setup instructions for local development

## Priority Order
1. Fix authentication issues in auth.controller.ts
2. Complete the booking system integration
3. Implement local image storage system
4. Add filtering/pagination to property listing
5. Set up Docker deployment
6. Complete remaining UI components
7. Add comprehensive error handling

Your task is to enhance and complete this existing application without introducing external dependencies, focusing first on fixing critical issues before adding new features.
