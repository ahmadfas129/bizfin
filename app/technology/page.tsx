export default function TechnologyPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-text-primary mb-6">Technology</h1>
      <p className="text-lg text-text-secondary mb-8">
        Tech industry developments and startup ecosystem. Explore the latest innovations,
        startup funding, and technology trends shaping the future.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-text-primary mb-3">
            AI Revolution Transforms Industries
          </h3>
          <p className="text-text-secondary">
            Artificial intelligence continues to reshape business operations across multiple sectors...
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-text-primary mb-3">
            Startup Raises $100M in Series B
          </h3>
          <p className="text-text-secondary">
            Promising fintech startup secures major funding round led by top venture capital firms...
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-text-primary mb-3">
            Quantum Computing Breakthrough
          </h3>
          <p className="text-text-secondary">
            Research team achieves significant milestone in quantum computing development...
          </p>
        </div>
      </div>
    </div>
  )
}
