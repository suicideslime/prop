# Propitious Home Finder

A modern real estate property finder application built with Next.js, TypeScript, Tailwind CSS, and Supabase.

## Features

- 🔍 Advanced property search with multiple filters
- 🏠 Detailed property listings with images and features
- 📅 Property booking system
- 👤 User authentication and profiles
- 📱 Responsive design for all devices
- 🔒 Secure API endpoints with authentication
- 🎨 Modern and clean UI with Tailwind CSS

## Tech Stack

- **Frontend:**
  - Next.js
  - TypeScript
  - Tailwind CSS
  - React Query
  - Supabase Client

- **Backend:**
  - Next.js API Routes
  - Supabase (Database & Authentication)
  - PostgreSQL

## Getting Started

### Prerequisites

- Node.js 16.x or later
- npm or yarn
- Supabase account

### Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/propitious-home-finder.git
   cd propitious-home-finder
   ```

2. Install dependencies:
   ```bash
   # Install frontend dependencies
   cd frontend
   npm install

   # Install backend dependencies
   cd ../backend
   npm install
   ```

3. Set up the database:
   - Create a new Supabase project
   - Run the SQL migrations in `supabase/migrations/20240320000000_initial_schema.sql`

4. Start the development server:
   ```bash
   # Start frontend
   cd frontend
   npm run dev

   # Start backend (in a new terminal)
   cd backend
   npm run dev
   ```

The application will be available at `http://localhost:3000`.

## Project Structure

```
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Next.js pages
│   │   ├── services/      # API services
│   │   ├── styles/        # Global styles
│   │   ├── types/         # TypeScript types
│   │   └── utils/         # Utility functions
│   └── public/            # Static assets
├── backend/
│   ├── pages/
│   │   └── api/          # API endpoints
│   └── lib/              # Backend utilities
└── supabase/
    └── migrations/       # Database migrations
```

## API Endpoints

### Properties

- `GET /api/properties` - List properties with filters
- `POST /api/properties` - Create a new property
- `GET /api/properties/:id` - Get property details
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property

### Bookings

- `GET /api/bookings` - List user's bookings
- `POST /api/bookings` - Create a new booking
- `POST /api/bookings/:id/cancel` - Cancel a booking

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Supabase](https://supabase.io/)
- [TypeScript](https://www.typescriptlang.org/)
