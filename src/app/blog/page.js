// src/app/blog/page.js
import { posts } from '../../data/posts';
import Link from 'next/link';

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Blog</h1>
        
        <div className="space-y-6">
          {posts.map((post) => (
            <Link 
              key={post.slug} 
              href={`/blog/${post.slug}`}
              className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                {post.title}
              </h2>
              <p className="text-gray-600 text-sm mb-3">{post.date}</p>
              <p className="text-gray-700">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}