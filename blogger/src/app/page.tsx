import Link from 'next/link';
import { posts } from '@/data/posts';

export default function Home() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Welcome to My Blogger</h1>
      <div className="space-y-8">
        {posts.map((post) => (
          <div key={post.id} className="border-b pb-4">
            <h2 className="text-2xl font-semibold mb-2">
              <Link href={`/posts/${post.slug}`} className="text-gray-800 hover:text-gray-600">
                {post.title}
              </Link>
            </h2>
            <p className="text-gray-600 mb-4">{post.excerpt}</p>
            <Link href={`/posts/${post.slug}`} className="text-blue-500 hover:underline">
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
