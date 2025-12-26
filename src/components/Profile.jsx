import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Navbar } from './Navbar';
import { PostCard } from './PostCard';
import { EditProfileModal } from './EditProfileModal';
import { Edit, UserPlus, UserMinus, ArrowLeft } from 'lucide-react';

export function Profile() {
  const { userId } = useParams();
  const {
    currentUser,
    getUserById,
    getUserPosts,
    getFollowersCount,
    getFollowingCount,
    isFollowing,
    toggleFollow,
    updateProfile,
  } = useApp();

  const [showEditModal, setShowEditModal] = useState(false);

  // If no userId param, show current user's profile
  const profileUserId = userId || currentUser?.id;
  const profileUser = profileUserId ? getUserById(profileUserId) : null;
  const isOwnProfile = currentUser?.id === profileUserId;
  const following = profileUserId ? isFollowing(profileUserId) : false;

  if (!profileUser) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500">User not found</p>
            <Link
              to="/"
              className="inline-flex items-center space-x-2 mt-4 text-purple-600 hover:text-purple-700"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Feed</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const userPosts = getUserPosts(profileUser.id);
  const followersCount = getFollowersCount(profileUser.id);
  const followingCount = getFollowingCount(profileUser.id);

  const handleFollow = () => {
    if (profileUserId) {
      toggleFollow(profileUserId);
    }
  };

  const handleSaveProfile = (name, bio, profilePicture) => {
    updateProfile(name, bio, profilePicture);
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100">
        <Navbar />

        <div className="max-w-5xl mx-auto px-4 py-8">
          {/* Back to Feed Link */}
          {!isOwnProfile && (
            <Link
              to="/"
              className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Feed</span>
            </Link>
          )}

          {/* Profile Header */}
          <div className="bg-white rounded-lg shadow mb-6">
            <div className="h-48 bg-gradient-to-r from-purple-500 to-pink-500 rounded-t-lg"></div>
            <div className="px-6 pb-6">
              <div className="flex items-end justify-between -mt-16 mb-4">
                <img
                  src={profileUser.profilePicture}
                  alt={profileUser.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div className="mb-4">
                  {isOwnProfile ? (
                    <button
                      onClick={() => setShowEditModal(true)}
                      className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      <Edit className="w-5 h-5" />
                      <span>Edit Profile</span>
                    </button>
                  ) : (
                    <button
                      onClick={handleFollow}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                        following
                          ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90'
                      }`}
                    >
                      {following ? (
                        <>
                          <UserMinus className="w-5 h-5" />
                          <span>Unfollow</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="w-5 h-5" />
                          <span>Follow</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <h1 className="text-gray-900 mb-2">{profileUser.name}</h1>
                <p className="text-gray-600">{profileUser.email}</p>
                {profileUser.bio && (
                  <p className="text-gray-700 mt-3">{profileUser.bio}</p>
                )}
              </div>

              <div className="flex items-center space-x-6 text-gray-600">
                <div>
                  <span className="text-gray-900">{userPosts.length}</span> posts
                </div>
                <div>
                  <span className="text-gray-900">{followersCount}</span> followers
                </div>
                <div>
                  <span className="text-gray-900">{followingCount}</span> following
                </div>
              </div>
            </div>
          </div>

          {/* User Posts */}
          <div className="max-w-2xl mx-auto">
            {userPosts.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <p className="text-gray-500">
                  {isOwnProfile ? "You haven't posted anything yet." : 'No posts yet.'}
                </p>
              </div>
            ) : (
              <div>
                {userPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {showEditModal && (
        <EditProfileModal
          user={profileUser}
          onClose={() => setShowEditModal(false)}
          onSave={handleSaveProfile}
        />
      )}
    </>
  );
}
