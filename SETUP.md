# Quick Setup Guide

## Prerequisites
- Node.js 20.x or higher
- npm package manager

## Setup Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Setup
The database is already migrated and seeded. If you need to reset:
```bash
# Reset database
rm prisma/dev.db

# Run migrations
npx prisma migrate dev

# Seed database
npm run db:seed
```

### 3. Start Development Server
```bash
npm run dev
```

The application will be available at: http://localhost:3000

## Default Admin Login

**Admin Dashboard:** http://localhost:3000/admin/dashboard

- **Email:** admin@bizfin.com
- **Password:** @Abc123456

## Testing User Authentication

1. **Sign Up:** http://localhost:3000/signup
   - Create a new user account
   - You'll be automatically logged in

2. **Login:** http://localhost:3000/login
   - Use your credentials to log in
   - Access your dashboard at http://localhost:3000/dashboard

## Testing Stripe Integration

The Stripe test keys are already configured in `.env`:
- Test card: 4242 4242 4242 4242
- Any future expiry date
- Any 3-digit CVC

1. Go to http://localhost:3000/pricing
2. Click "Subscribe Now" on any plan
3. You'll be redirected to Stripe Checkout
4. Use test card details to complete payment

## Database Management

### View Database in Prisma Studio
```bash
npx prisma studio
```

This opens a GUI at http://localhost:5555 to view and edit database records.

### Reset Database
```bash
rm prisma/dev.db
npx prisma migrate dev
npm run db:seed
```

## Project Structure Overview

```
bizn/
├── app/                    # Next.js pages and routes
│   ├── api/               # API routes (auth, checkout)
│   ├── admin/             # Admin dashboard
│   ├── dashboard/         # User dashboard
│   └── [various pages]/   # Public pages
├── components/            # Reusable React components
├── contexts/             # React context providers
├── lib/                  # Utility functions and configs
├── prisma/               # Database schema and migrations
└── public/               # Static assets
```

## Available Commands

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run db:seed    # Seed database with sample data
npx prisma studio  # Open database GUI
```

## Features to Test

### Homepage
- ✅ Hero section with CTA buttons
- ✅ Market overview section
- ✅ Latest news categories
- ✅ Subscription CTA

### Authentication
- ✅ User registration (/signup)
- ✅ User login (/login)
- ✅ Protected routes (dashboard, admin)
- ✅ Logout functionality

### User Dashboard
- ✅ Account information display
- ✅ Subscription status
- ✅ Quick actions (upgrade, browse)

### Admin Dashboard
- ✅ Overview stats
- ✅ Article management (create form)
- ✅ User management view
- ✅ Subscription management
- ✅ Category management
- ✅ Analytics view

### Pricing Page
- ✅ Three tier plans
- ✅ Stripe checkout integration
- ✅ Feature comparison

### Category Pages
- ✅ Markets
- ✅ Economy
- ✅ Companies
- ✅ Technology
- ✅ Opinion
- ✅ Insights

### Other Pages
- ✅ About page
- ✅ Contact form
- ✅ Responsive navigation
- ✅ Footer with links

## Troubleshooting

### Port 3000 is already in use
```bash
# Kill process on port 3000 (Windows)
npx kill-port 3000

# Or use a different port
npm run dev -- -p 3001
```

### Database errors
```bash
# Regenerate Prisma client
npx prisma generate

# Reset database
rm prisma/dev.db
npx prisma migrate dev
npm run db:seed
```

### Module not found errors
```bash
# Clear Next.js cache and reinstall
rm -rf .next node_modules
npm install
```

## Production Deployment Checklist

Before deploying to production:

1. ✅ Change `NEXTAUTH_SECRET` to a secure random string
2. ✅ Change `JWT_SECRET` to a secure random string
3. ✅ Update `NEXTAUTH_URL` to your production domain
4. ✅ Use Stripe production keys
5. ✅ Set up Stripe webhooks
6. ✅ Use a production database (PostgreSQL recommended)
7. ✅ Enable HTTPS
8. ✅ Set up proper error logging
9. ✅ Configure email service for notifications
10. ✅ Add rate limiting to API routes

## Next Steps

1. Test all authentication flows
2. Test Stripe checkout (use test cards)
3. Create sample articles in admin dashboard
4. Test responsive design on mobile devices
5. Verify all navigation links work
6. Test form submissions

## Support

For issues or questions, refer to:
- README.md for detailed documentation
- Prisma docs: https://www.prisma.io/docs
- Next.js docs: https://nextjs.org/docs
- Stripe docs: https://stripe.com/docs

---

**Happy coding! 🚀**
