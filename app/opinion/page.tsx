export default function OpinionPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-text-primary mb-6">Opinion</h1>
      <p className="text-lg text-text-secondary mb-8">
        Editorial columns and expert viewpoints. Read insightful analysis and perspectives
        from leading financial experts and industry thought leaders.
      </p>
      <div className="space-y-8">
        <article className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            The Future of Global Markets in an Uncertain World
          </h2>
          <div className="text-text-secondary mb-4">
            <span className="font-semibold">By John Smith</span> • March 9, 2026
          </div>
          <p className="text-text-secondary leading-relaxed mb-4">
            As we navigate through unprecedented economic times, it's crucial to understand
            the forces shaping global markets. Central banks worldwide are walking a tightrope
            between controlling inflation and maintaining economic growth...
          </p>
          <button className="text-primary font-semibold hover:underline">
            Read full article →
          </button>
        </article>

        <article className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-text-primary mb-4">
            Why Technology Stocks Still Have Room to Run
          </h2>
          <div className="text-text-secondary mb-4">
            <span className="font-semibold">By Sarah Johnson</span> • March 8, 2026
          </div>
          <p className="text-text-secondary leading-relaxed mb-4">
            Despite recent volatility, technology stocks continue to present compelling
            investment opportunities. The digital transformation accelerated by recent events
            has created structural changes in the economy...
          </p>
          <button className="text-primary font-semibold hover:underline">
            Read full article →
          </button>
        </article>
      </div>
    </div>
  )
}
