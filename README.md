# BIZFIN - Financial News & Market Intelligence Platform

A professional financial news and business insights platform built with modern web technologies. Inspired by LiveMint's editorial layout and design style.

## 🚀 Features

- **Modern Financial News Platform** - Clean editorial layout with newspaper-style content hierarchy
- **Secure Authentication** - JWT-based authentication with bcrypt password hashing
- **User Dashboard** - Personalized dashboard for managing subscriptions and saved articles
- **Admin CMS Dashboard** - Complete content management system for articles, users, and categories
- **Stripe Payments** - Integrated subscription system with three tier pricing
- **Multi-language Support** - Support for 20 languages
- **Responsive Design** - Mobile-first responsive design using TailwindCSS
- **Premium Content** - Content paywall for premium subscribers
- **Real-time Market Data** - Market overview and financial indicators

## 📦 Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS v4
- **Database:** SQLite with Prisma ORM
- **Authentication:** JWT + bcrypt
- **Payments:** Stripe
- **Internationalization:** next-intl

## 🎨 Color Scheme

- **Primary:** #00A862 (Mint Green)
- **Secondary:** #0F5132 (Deep Financial Green)
- **Accent:** #F59E0B (Business Gold)
- **Highlight:** #2563EB (News Blue)

## 🛠️ Installation & Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Environment variables are already configured in `.env`**

3. **Run database migrations** (if not already done)
   ```bash
   npx prisma migrate dev
   ```

4. **Seed the database**
   ```bash
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)**

## 👤 Default Admin Credentials

- **Email:** admin@bizfin.com
- **Password:** @Abc123456

Access admin dashboard: [http://localhost:3000/admin/dashboard](http://localhost:3000/admin/dashboard)

## 📄 Available Pages

- `/` - Homepage
- `/markets` - Markets news
- `/economy` - Economy news
- `/companies` - Companies news
- `/technology` - Technology news
- `/opinion` - Opinion articles
- `/insights` - Business insights
- `/pricing` - Subscription plans
- `/about` - About page
- `/contact` - Contact form
- `/login` - Login
- `/signup` - Sign up
- `/dashboard` - User dashboard (protected)
- `/admin/dashboard` - Admin dashboard (protected)

## 💳 Pricing Plans

1. **Starter** - $9/month
2. **Professional** - $29/month (Most Popular)
3. **Enterprise** - $79/month

## 🗄️ Database Models

- User
- Subscription
- Payment
- Category
- Article
- SavedArticle
- AdminLog

## 🚧 Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:seed      # Seed database
npx prisma studio    # Open Prisma Studio
```

## 🌍 Supported Languages

English, Spanish, French, German, Italian, Portuguese, Dutch, Russian, Chinese, Japanese, Korean, Arabic, Hindi, Urdu, Turkish, Indonesian, Thai, Vietnamese, Polish, Swedish

---

**Built with ❤️ using Next.js, TypeScript, and TailwindCSS**

