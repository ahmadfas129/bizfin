import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('@Abc123456', 10)
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@bizfin.com' },
    update: {},
    create: {
      email: 'admin@bizfin.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'admin',
    },
  })

  console.log('Created admin user:', admin)

  // Create categories
  const categories = [
    { name: 'Markets', slug: 'markets', description: 'Stock market news and investment insights' },
    { name: 'Economy', slug: 'economy', description: 'Macroeconomic trends and policy updates' },
    { name: 'Companies', slug: 'companies', description: 'Corporate announcements and financial reports' },
    { name: 'Technology', slug: 'technology', description: 'Tech industry developments and startup ecosystem' },
    { name: 'Politics', slug: 'politics', description: 'Government policy affecting markets' },
    { name: 'Opinion', slug: 'opinion', description: 'Editorial columns and expert viewpoints' },
    { name: 'Insights', slug: 'insights', description: 'Business research and investment strategies' },
  ]

  for (const category of categories) {
    const createdCategory = await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    })
    console.log('Created category:', createdCategory.name)
  }

  // Create sample articles
  const marketsCategory = await prisma.category.findUnique({ where: { slug: 'markets' } })
  const economyCategory = await prisma.category.findUnique({ where: { slug: 'economy' } })
  const techCategory = await prisma.category.findUnique({ where: { slug: 'technology' } })

  if (marketsCategory && economyCategory && techCategory) {
    const articles = [
      {
        title: 'Stock Market Rallies on Fed Decision',
        slug: 'stock-market-rallies-fed-decision',
        excerpt: 'Major indices surge as Federal Reserve maintains interest rates...',
        content: 'The stock market experienced a significant rally today as the Federal Reserve announced its decision to maintain current interest rates. Major indices including the S&P 500, NASDAQ, and Dow Jones Industrial Average all posted substantial gains. Investors responded positively to the Fed\'s dovish stance and optimistic economic outlook.',
        author: 'John Smith',
        categoryId: marketsCategory.id,
        isPremium: false,
        published: true,
      },
      {
        title: 'GDP Growth Exceeds Expectations',
        slug: 'gdp-growth-exceeds-expectations',
        excerpt: 'Latest economic data shows stronger than anticipated growth...',
        content: 'The latest GDP figures released today show the economy growing at a faster pace than economists had anticipated. This robust growth is attributed to strong consumer spending, business investment, and improved manufacturing output. Analysts are revising their forecasts upward for the remainder of the year.',
        author: 'Sarah Johnson',
        categoryId: economyCategory.id,
        isPremium: false,
        published: true,
      },
      {
        title: 'AI Revolution Transforms Finance',
        slug: 'ai-revolution-transforms-finance',
        excerpt: 'Artificial intelligence reshapes investment strategies...',
        content: 'Artificial intelligence is revolutionizing the financial services industry. From algorithmic trading to risk assessment and customer service, AI technologies are transforming how financial institutions operate. This comprehensive report examines the impact of AI on various aspects of finance and what it means for investors and consumers.',
        author: 'Michael Chen',
        categoryId: techCategory.id,
        isPremium: true,
        published: true,
      },
    ]

    for (const article of articles) {
      const createdArticle = await prisma.article.create({
        data: article,
      })
      console.log('Created article:', createdArticle.title)
    }
  }

  console.log('Seeding complete!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
