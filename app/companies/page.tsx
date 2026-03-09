export default function CompaniesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-text-primary mb-6">Companies</h1>
      <p className="text-lg text-text-secondary mb-8">
        Corporate announcements and financial reports. Track earnings, mergers and acquisitions,
        and strategic business developments.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-text-primary mb-3">
            Tech Giant Reports Record Earnings
          </h3>
          <p className="text-text-secondary">
            Major technology company posts exceptional quarterly results, surpassing analyst expectations...
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-text-primary mb-3">
            Merger Announced in Healthcare Sector
          </h3>
          <p className="text-text-secondary">
            Two leading pharmaceutical companies plan strategic merger to enhance research capabilities...
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-text-primary mb-3">
            Retail Giant Expands Global Operations
          </h3>
          <p className="text-text-secondary">
            Major retailer announces expansion into new international markets with aggressive growth strategy...
          </p>
        </div>
      </div>
    </div>
  )
}
