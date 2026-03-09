import Link from 'next/link'

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary to-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Global Business & Financial News Platform
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
              Real-time business news, market insights, and economic analysis for investors and professionals worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/markets"
                className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-center"
              >
                Read Latest News
              </Link>
              <Link
                href="/insights"
                className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors text-center"
              >
                Explore Market Insights
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Market Data Section */}
      <section className="py-12 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-text-primary mb-8">Market Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'S&P 500', value: '4,783.45', change: '+1.2%', positive: true },
              { name: 'NASDAQ', value: '15,095.14', change: '+1.8%', positive: true },
              { name: 'Dow Jones', value: '37,248.35', change: '-0.3%', positive: false },
              { name: 'Gold', value: '$2,045.30', change: '+0.5%', positive: true },
            ].map((market) => (
              <div key={market.name} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-sm font-semibold text-text-secondary mb-2">{market.name}</h3>
                <p className="text-2xl font-bold text-text-primary mb-1">{market.value}</p>
                <p className={`text-sm font-semibold ${market.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {market.change}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured News Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-text-primary mb-8">Latest News</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: 'Markets',
                title: 'Stock Market Rallies on Fed Decision',
                excerpt: 'Major indices surge as Federal Reserve maintains interest rates...',
                link: '/markets',
              },
              {
                category: 'Economy',
                title: 'GDP Growth Exceeds Expectations',
                excerpt: 'Latest economic data shows stronger than anticipated growth...',
                link: '/economy',
              },
              {
                category: 'Technology',
                title: 'AI Revolution Transforms Finance',
                excerpt: 'Artificial intelligence reshapes investment strategies...',
                link: '/technology',
              },
              {
                category: 'Companies',
                title: 'Tech Giants Report Q4 Earnings',
                excerpt: 'Major technology companies exceed analyst projections...',
                link: '/companies',
              },
              {
                category: 'Opinion',
                title: 'The Future of Global Markets',
                excerpt: 'Expert analysis on emerging market trends and opportunities...',
                link: '/opinion',
              },
              {
                category: 'Insights',
                title: 'Investment Strategies for 2026',
                excerpt: 'Comprehensive guide to portfolio diversification...',
                link: '/insights',
              },
            ].map((item, index) => (
              <Link key={index} href={item.link} className="group">
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                    {item.category}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-text-primary group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-text-secondary">{item.excerpt}</p>
                  <div className="mt-4 text-primary font-semibold group-hover:underline">
                    Read more →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription CTA */}
      <section className="py-16 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get Premium Access
          </h2>
          <p className="text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Subscribe to unlock exclusive insights, research reports, and premium content
          </p>
          <Link
            href="/pricing"
            className="inline-block bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            View Pricing Plans
          </Link>
        </div>
      </section>
    </div>
  )
}

