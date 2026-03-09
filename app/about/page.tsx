export default function AboutPage() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            About BizFin
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Your trusted source for global business and financial news
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-text-primary mb-4">Our Mission</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              BizFin is dedicated to providing real-time business news, market insights,
              and economic analysis to investors and professionals worldwide. We strive
              to deliver accurate, timely, and actionable information that empowers our
              readers to make informed financial decisions.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Our team of experienced journalists and financial analysts work around the
              clock to bring you comprehensive coverage of global markets, economic trends,
              and business developments.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-text-primary mb-4">What We Cover</h2>
            <ul className="space-y-3">
              {[
                'Global stock markets and investment insights',
                'Macroeconomic trends and policy analysis',
                'Corporate earnings and business strategy',
                'Technology innovation and startup ecosystem',
                'Political developments affecting markets',
                'Expert commentary and editorial viewpoints',
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <svg
                    className="h-6 w-6 text-primary mr-3 flex-shrink-0 mt-0.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-text-secondary">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-lg p-12 text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Subscribe to BizFin today and get access to premium content, exclusive research,
            and real-time market data.
          </p>
          <a
            href="/pricing"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            View Pricing Plans
          </a>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-text-primary mb-8 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-light p-6 rounded-lg text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Accuracy</h3>
              <p className="text-text-secondary">
                We are committed to delivering accurate and verified information
              </p>
            </div>
            <div className="bg-light p-6 rounded-lg text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Timeliness</h3>
              <p className="text-text-secondary">
                Breaking news and real-time updates when they matter most
              </p>
            </div>
            <div className="bg-light p-6 rounded-lg text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Depth</h3>
              <p className="text-text-secondary">
                In-depth analysis and insights beyond the headlines
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
