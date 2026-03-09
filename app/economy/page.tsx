export default function EconomyPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-text-primary mb-6">Economy</h1>
      <p className="text-lg text-text-secondary mb-8">
        Macroeconomic trends and policy updates. Get comprehensive analysis of economic indicators,
        central bank policies, and global economic developments.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-text-primary mb-3">
            GDP Growth Beats Forecasts
          </h3>
          <p className="text-text-secondary">
            Latest quarterly GDP figures exceed expectations, signaling continued economic strength...
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-text-primary mb-3">
            Central Bank Holds Rates Steady
          </h3>
          <p className="text-text-secondary">
            Federal Reserve maintains current interest rate policy as inflation shows signs of cooling...
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-text-primary mb-3">
            Employment Data Shows Strong Labor Market
          </h3>
          <p className="text-text-secondary">
            Unemployment remains low as job creation continues across multiple sectors...
          </p>
        </div>
      </div>
    </div>
  )
}
