export default function InsightsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-text-primary mb-6">Insights</h1>
      <p className="text-lg text-text-secondary mb-8">
        In-depth business research articles, economic outlook reports, investment strategy guides,
        and comprehensive industry analysis.
      </p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <div className="bg-gradient-to-br from-primary to-secondary text-white p-8 rounded-lg">
          <span className="bg-accent px-3 py-1 rounded-full text-sm font-semibold">Premium</span>
          <h2 className="text-3xl font-bold mt-4 mb-4">
            2026 Investment Strategy Guide
          </h2>
          <p className="mb-6">
            Comprehensive analysis of market opportunities and risk management strategies
            for the year ahead.
          </p>
          <button className="bg-white text-primary px-6 py-2 rounded-lg font-semibold hover:bg-gray-100">
            Access Report
          </button>
        </div>

        <div className="bg-gradient-to-br from-secondary to-dark text-white p-8 rounded-lg">
          <span className="bg-accent px-3 py-1 rounded-full text-sm font-semibold">Premium</span>
          <h2 className="text-3xl font-bold mt-4 mb-4">
            Global Economic Outlook
          </h2>
          <p className="mb-6">
            Expert forecasts and analysis of economic trends across major markets
            and emerging economies.
          </p>
          <button className="bg-white text-primary px-6 py-2 rounded-lg font-semibold hover:bg-gray-100">
            Access Report
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-text-primary">Recent Research</h2>
        
        {[
          {
            title: 'The Rise of Sustainable Investing',
            category: 'ESG Trends',
            excerpt: 'How environmental, social, and governance factors are reshaping investment decisions...',
          },
          {
            title: 'Cryptocurrency Market Analysis',
            category: 'Digital Assets',
            excerpt: 'Deep dive into the evolving cryptocurrency landscape and institutional adoption...',
          },
          {
            title: 'Emerging Markets Growth Potential',
            category: 'Global Markets',
            excerpt: 'Identifying high-growth opportunities in developing economies...',
          },
        ].map((insight, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <span className="text-xs font-semibold text-primary uppercase tracking-wide">
              {insight.category}
            </span>
            <h3 className="text-xl font-bold text-text-primary mt-2 mb-2">
              {insight.title}
            </h3>
            <p className="text-text-secondary mb-4">{insight.excerpt}</p>
            <button className="text-primary font-semibold hover:underline">
              Read more →
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
