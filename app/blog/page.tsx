import Navigation from '@/components/Navigation';
import Link from 'next/link';

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: 'SIP explained: The quiet way to wealth',
      excerpt: 'Systematic Investment Plans don\'t have to be complicated. We break it down in plain English.',
      date: 'November 2026',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'Compound interest: Your money\'s best friend',
      excerpt: 'How small, consistent choices grow into real change over time — without any panic.',
      date: 'October 2026',
      readTime: '4 min read',
    },
    {
      id: 3,
      title: 'Budgeting without stress',
      excerpt: 'We don\'t believe in spreadsheets that make you feel guilty. Here\'s our approach.',
      date: 'September 2026',
      readTime: '6 min read',
    },
  ];

  return (
    <div className="min-h-screen bg-light-gray">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="text-xs text-accent-green uppercase tracking-wider mb-2">Blog</div>
          <h1 className="text-4xl font-bold text-forest-green mb-4">Calm money, clear thinking.</h1>
          <p className="text-dark-gray text-lg">
            No clickbait, no FOMO — just plain-English guides to help you feel confident about your money.
          </p>
        </div>

        <div className="space-y-8">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-xs text-accent-green uppercase tracking-wider mb-2">
                {post.date} · {post.readTime}
              </div>
              <h2 className="text-2xl font-bold text-forest-green mb-2">
                <Link href="#" className="hover:text-accent-green">
                  {post.title}
                </Link>
              </h2>
              <p className="text-dark-gray">{post.excerpt}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 px-4 bg-white border-t border-medium-gray mt-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-forest-green font-bold text-xl">🌿 Evergreen</div>
            <div className="flex gap-6 text-dark-gray text-sm">
              <Link href="/blog" className="hover:text-forest-green">Blog</Link>
              <Link href="/how-it-works" className="hover:text-forest-green">Security</Link>
              <Link href="/profile" className="hover:text-forest-green">Sign in</Link>
            </div>
            <div className="text-dark-gray text-sm">
              © 2026 Evergreen Wealth Track.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
