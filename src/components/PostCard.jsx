import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Heart, MessageCircle, Edit, Trash2, Send } from 'lucide-react';
import { EditPostModal } from './EditPostModal';

export function PostCard({ post }) {
  const {
    currentUser,
    getUserById,
    hasLiked,
    toggleLike,
    getPostLikes,
    getPostComments,
    addComment,
    deleteComment,
    updatePost,
    deletePost,
  } = useApp();

  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);

  const postAuthor = getUserById(post.userId);
  const liked = hasLiked(post.id);
  const likesCount = getPostLikes(post.id);
  const comments = getPostComments(post.id);
  const isOwnPost = currentUser?.id === post.userId;

  const handleLike = () => {
    toggleLike(post.id);
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
  };

  const handleDeletePost = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deletePost(post.id);
    }
  };

  const handleSaveEdit = (content, imageUrl) => {
    updatePost(post.id, content, imageUrl);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (!postAuthor) return null;

  return (
    <>
      <div className="bg-white rounded-lg shadow mb-6">
        {/* Post Header */}
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <Link
              to={`/profile/${post.userId}`}
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
            >
              <img
                src={postAuthor.profilePicture}
                alt={postAuthor.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="text-gray-900">{postAuthor.name}</h3>
                <p className="text-sm text-gray-500">{formatDate(post.createdAt)}</p>
              </div>
            </Link>

            {isOwnPost && (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowEditModal(true)}
                  className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                  title="Edit post"
                >
                  <Edit className="w-5 h-5" />
                </button>
                <button
                  onClick={handleDeletePost}
                  className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete post"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Post Content */}
          <p className="text-gray-900 whitespace-pre-wrap mb-4">{post.content}</p>

          {/* Post Image */}
          {post.imageUrl && (
            <img
              src={post.imageUrl}
              alt="Post content"
              className="w-full rounded-lg object-cover max-h-96"
            />
          )}
        </div>

        {/* Post Actions */}
        <div className="px-6 py-3 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
            <span>{likesCount} {likesCount === 1 ? 'like' : 'likes'}</span>
            <span>{comments.length} {comments.length === 1 ? 'comment' : 'comments'}</span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                liked
                  ? 'text-red-600 bg-red-50'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
              <span>Like</span>
            </button>

            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Comment</span>
            </button>
          </div>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            {/* Comment Form */}
            <form onSubmit={handleComment} className="flex items-start space-x-3 mb-4">
              <img
                src={currentUser?.profilePicture}
                alt={currentUser?.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="flex-1 flex items-center space-x-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={!commentText.trim()}
                  className="p-2 bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-3">
              {comments.map((comment) => {
                const commentAuthor = getUserById(comment.userId);
                const isOwnComment = currentUser?.id === comment.userId;

                if (!commentAuthor) return null;

                return (
                  <div key={comment.id} className="flex items-start space-x-3">
                    <Link to={`/profile/${comment.userId}`}>
                      <img
                        src={commentAuthor.profilePicture}
                        alt={commentAuthor.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 bg-white rounded-lg px-4 py-2">
                      <div className="flex items-center justify-between">
                        <Link
                          to={`/profile/${comment.userId}`}
                          className="text-gray-900 hover:underline"
                        >
                          {commentAuthor.name}
                        </Link>
                        {isOwnComment && (
                          <button
                            onClick={() => deleteComment(comment.id)}
                            className="text-gray-400 hover:text-red-600 transition-colors"
                            title="Delete comment"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <p className="text-gray-700 mt-1">{comment.content}</p>
                      <p className="text-xs text-gray-500 mt-1">{formatDate(comment.createdAt)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {showEditModal && (
        <EditPostModal
          post={post}
          onClose={() => setShowEditModal(false)}
          onSave={handleSaveEdit}
        />
      )}
    </>
  );
}
