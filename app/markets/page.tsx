export default function MarketsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-text-primary mb-6">Markets</h1>
      <p className="text-lg text-text-secondary mb-8">
        Stock market news and investment insights. Stay updated with the latest market trends,
        analysis, and investment opportunities.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-text-primary mb-3">
            Market Update: Strong Rally Continues
          </h3>
          <p className="text-text-secondary">
            Stock markets worldwide show positive momentum as investors respond to favorable economic indicators...
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-text-primary mb-3">
            Tech Stocks Lead Market Gains
          </h3>
          <p className="text-text-secondary">
            Technology sector outperforms as major companies report strong quarterly results...
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-text-primary mb-3">
            Emerging Markets Show Resilience
          </h3>
          <p className="text-text-secondary">
            Developing economies demonstrate robust growth despite global economic challenges...
          </p>
        </div>
      </div>
    </div>
  )
}
