import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Navbar } from './Navbar';
import { CreatePost } from './CreatePost';
import { PostCard } from './PostCard';

export function Feed() {
  const { posts } = useApp();

  // Sort posts by creation date (newest first)
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <CreatePost />

        {sortedPosts.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500 mb-4">No posts yet. Be the first to share something!</p>
          </div>
        ) : (
          <div>
            {sortedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
