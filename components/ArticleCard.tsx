import Link from 'next/link'
import Image from 'next/image'

interface ArticleCardProps {
  id: string
  title: string
  excerpt?: string
  featuredImage?: string
  author: string
  createdAt: Date
  categoryName: string
  categorySlug: string
  isPremium: boolean
  slug: string
}

const ArticleCard = ({
  title,
  excerpt,
  featuredImage,
  author,
  createdAt,
  categoryName,
  categorySlug,
  isPremium,
  slug,
}: ArticleCardProps) => {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Featured Image */}
      <Link href={`/article/${slug}`}>
        <div className="relative h-48 bg-gray-200">
          {featuredImage ? (
            <Image
              src={featuredImage}
              alt={title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full bg-light">
              <span className="text-primary text-4xl font-bold">BF</span>
            </div>
          )}
          {isPremium && (
            <div className="absolute top-2 right-2 bg-accent text-white px-2 py-1 rounded text-xs font-semibold">
              Premium
            </div>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <Link
          href={`/${categorySlug}`}
          className="text-xs font-semibold text-primary uppercase tracking-wide hover:underline"
        >
          {categoryName}
        </Link>

        {/* Title */}
        <Link href={`/article/${slug}`}>
          <h3 className="mt-2 text-lg font-bold text-text-primary hover:text-primary transition-colors line-clamp-2">
            {title}
          </h3>
        </Link>

        {/* Excerpt */}
        {excerpt && (
          <p className="mt-2 text-sm text-text-secondary line-clamp-3">
            {excerpt}
          </p>
        )}

        {/* Meta */}
        <div className="mt-4 flex items-center justify-between text-xs text-text-secondary">
          <span className="font-medium">{author}</span>
          <span>{formatDate(createdAt)}</span>
        </div>
      </div>
    </article>
  )
}

export default ArticleCard
