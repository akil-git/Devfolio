import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../firebase/firebase.init';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';

const AppContext = createContext(undefined);

const STORAGE_KEY = 'social_media_app_data';

// Initial mock users
const initialUsers = [
  {
    id: '1',
    email: 'john@example.com',
    name: 'John Doe',
    bio: 'Software developer and tech enthusiast. Love coding and coffee ☕',
    profilePicture: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    createdAt: new Date('2024-01-15').toISOString(),
  },
  {
    id: '2',
    email: 'jane@example.com',
    name: 'Jane Smith',
    bio: 'Designer | Travel enthusiast 🌍 | Making the world beautiful one pixel at a time',
    profilePicture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    createdAt: new Date('2024-02-10').toISOString(),
  },
  {
    id: '3',
    email: 'alex@example.com',
    name: 'Alex Johnson',
    bio: 'Photographer | Nature lover 📸 | Capturing moments that matter',
    profilePicture: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    createdAt: new Date('2024-03-05').toISOString(),
  },
];

// Initial mock posts
const initialPosts = [
  {
    id: '1',
    userId: '2',
    content: 'Just finished an amazing design project! The client loved it 🎨✨',
    imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
    createdAt: new Date('2024-12-15T10:30:00').toISOString(),
    updatedAt: new Date('2024-12-15T10:30:00').toISOString(),
  },
  {
    id: '2',
    userId: '1',
    content: 'Beautiful day for coding! Working on a new React project with some exciting features.',
    createdAt: new Date('2024-12-15T14:20:00').toISOString(),
    updatedAt: new Date('2024-12-15T14:20:00').toISOString(),
  },
  {
    id: '3',
    userId: '3',
    content: 'Captured this stunning sunset yesterday. Nature never ceases to amaze me! 🌅',
    imageUrl: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&h=600&fit=crop',
    createdAt: new Date('2024-12-14T18:45:00').toISOString(),
    updatedAt: new Date('2024-12-14T18:45:00').toISOString(),
  },
  {
    id: '4',
    userId: '2',
    content: 'Coffee and creativity - the perfect combination for a productive morning! ☕',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop',
    createdAt: new Date('2024-12-14T09:15:00').toISOString(),
    updatedAt: new Date('2024-12-14T09:15:00').toISOString(),
  },
];

// Initial mock comments
const initialComments = [
  {
    id: '1',
    postId: '1',
    userId: '1',
    content: 'This looks fantastic! Great work!',
    createdAt: new Date('2024-12-15T11:00:00').toISOString(),
  },
  {
    id: '2',
    postId: '1',
    userId: '3',
    content: 'Love the color palette! 🎨',
    createdAt: new Date('2024-12-15T12:30:00').toISOString(),
  },
  {
    id: '3',
    postId: '3',
    userId: '2',
    content: 'Absolutely stunning! You have such a great eye for photography.',
    createdAt: new Date('2024-12-14T19:00:00').toISOString(),
  },
];

// Initial mock likes
const initialLikes = [
  { id: '1', postId: '1', userId: '1', createdAt: new Date('2024-12-15T10:35:00').toISOString() },
  { id: '2', postId: '1', userId: '3', createdAt: new Date('2024-12-15T11:20:00').toISOString() },
  { id: '3', postId: '2', userId: '2', createdAt: new Date('2024-12-15T14:25:00').toISOString() },
  { id: '4', postId: '3', userId: '1', createdAt: new Date('2024-12-14T19:00:00').toISOString() },
  { id: '5', postId: '3', userId: '2', createdAt: new Date('2024-12-14T19:15:00').toISOString() },
  { id: '6', postId: '4', userId: '1', createdAt: new Date('2024-12-14T09:30:00').toISOString() },
];

// Initial mock follows
const initialFollows = [
  { id: '1', followerId: '1', followingId: '2', createdAt: new Date('2024-12-01').toISOString() },
  { id: '2', followerId: '1', followingId: '3', createdAt: new Date('2024-12-02').toISOString() },
  { id: '3', followerId: '2', followingId: '1', createdAt: new Date('2024-12-03').toISOString() },
  { id: '4', followerId: '3', followingId: '2', createdAt: new Date('2024-12-04').toISOString() },
];

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(initialUsers);
  const [posts, setPosts] = useState(initialPosts);
  const [comments, setComments] = useState(initialComments);
  const [likes, setLikes] = useState(initialLikes);
  const [follows, setFollows] = useState(initialFollows);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load data from localStorage and setup Firebase auth listener
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        setUsers(data.users || initialUsers);
        setPosts(data.posts || initialPosts);
        setComments(data.comments || initialComments);
        setLikes(data.likes || initialLikes);
        setFollows(data.follows || initialFollows);
      }
    } catch (error) {
      console.error('Error loading data from localStorage:', error);
    }

    // Setup Firebase auth listener
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // User is logged in - find or create user in local state
        const storedUsers = localStorage.getItem(STORAGE_KEY);
        const userData = storedUsers ? JSON.parse(storedUsers).users || initialUsers : initialUsers;
        
        let user = userData.find((u) => u.id === firebaseUser.uid);
        if (!user) {
          user = {
            id: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || 'User',
            bio: '',
            profilePicture: firebaseUser.photoURL || 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&h=400&fit=crop',
            createdAt: new Date().toISOString(),
          };
        }
        setCurrentUser(user);
      } else {
        // User is logged out
        setCurrentUser(null);
      }
      setIsInitialized(true);
    });

    return () => unsubscribe();
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    if (!isInitialized) return;
    
    try {
      const data = {
        currentUser,
        users,
        posts,
        comments,
        likes,
        follows,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data to localStorage:', error);
    }
  }, [currentUser, users, posts, comments, likes, follows, isInitialized]);

  const login = async (email, password) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      const firebaseUser = result.user;
      
      // Find or create user in local state
      let user = users.find((u) => u.email === firebaseUser.email);
      if (!user) {
        user = {
          id: firebaseUser.uid,
          email: firebaseUser.email,
          name: firebaseUser.displayName || 'User',
          bio: '',
          profilePicture: firebaseUser.photoURL || 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&h=400&fit=crop',
          createdAt: new Date().toISOString(),
        };
        setUsers([...users, user]);
      }
      
      setCurrentUser(user);
      return true;
    } catch (error) {
      console.error('Login error:', error.code, error.message);
      return false;
    }
  };

  const register = async (email, password, name) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = result.user;
      
      const newUser = {
        id: firebaseUser.uid,
        email: firebaseUser.email,
        name,
        bio: '',
        profilePicture: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&h=400&fit=crop',
        createdAt: new Date().toISOString(),
      };

      setUsers([...users, newUser]);
      setCurrentUser(newUser);
      return true;
    } catch (error) {
      console.error('Registration error:', error.code, error.message);
      return false;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setCurrentUser(null);
    } catch (error) {
      console.error('Logout error:', error.message);
    }
  };

  const createPost = (content, imageUrl) => {
    if (!currentUser) return;

    const newPost = {
      id: Date.now().toString(),
      userId: currentUser.id,
      content,
      imageUrl,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setPosts([newPost, ...posts]);
  };

  const updatePost = (postId, content, imageUrl) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, content, imageUrl, updatedAt: new Date().toISOString() }
          : post
      )
    );
  };

  const deletePost = (postId) => {
    setPosts(posts.filter((post) => post.id !== postId));
    setComments(comments.filter((comment) => comment.postId !== postId));
    setLikes(likes.filter((like) => like.postId !== postId));
  };

  const addComment = (postId, content) => {
    if (!currentUser) return;

    const newComment = {
      id: Date.now().toString(),
      postId,
      userId: currentUser.id,
      content,
      createdAt: new Date().toISOString(),
    };

    setComments([...comments, newComment]);
  };

  const deleteComment = (commentId) => {
    setComments(comments.filter((comment) => comment.id !== commentId));
  };

  const toggleLike = (postId) => {
    if (!currentUser) return;

    const existingLike = likes.find(
      (like) => like.postId === postId && like.userId === currentUser.id
    );

    if (existingLike) {
      setLikes(likes.filter((like) => like.id !== existingLike.id));
    } else {
      const newLike = {
        id: Date.now().toString(),
        postId,
        userId: currentUser.id,
        createdAt: new Date().toISOString(),
      };
      setLikes([...likes, newLike]);
    }
  };

  const toggleFollow = (userId) => {
    if (!currentUser || userId === currentUser.id) return;

    const existingFollow = follows.find(
      (follow) => follow.followerId === currentUser.id && follow.followingId === userId
    );

    if (existingFollow) {
      setFollows(follows.filter((follow) => follow.id !== existingFollow.id));
    } else {
      const newFollow = {
        id: Date.now().toString(),
        followerId: currentUser.id,
        followingId: userId,
        createdAt: new Date().toISOString(),
      };
      setFollows([...follows, newFollow]);
    }
  };

  const updateProfile = (name, bio, profilePicture) => {
    if (!currentUser) return;

    const updatedUser = { ...currentUser, name, bio, profilePicture };
    setCurrentUser(updatedUser);
    setUsers(users.map((user) => (user.id === currentUser.id ? updatedUser : user)));
  };

  const isFollowing = (userId) => {
    if (!currentUser) return false;
    return follows.some(
      (follow) => follow.followerId === currentUser.id && follow.followingId === userId
    );
  };

  const hasLiked = (postId) => {
    if (!currentUser) return false;
    return likes.some((like) => like.postId === postId && like.userId === currentUser.id);
  };

  const getPostLikes = (postId) => {
    return likes.filter((like) => like.postId === postId).length;
  };

  const getPostComments = (postId) => {
    return comments.filter((comment) => comment.postId === postId);
  };

  const getUserById = (userId) => {
    return users.find((user) => user.id === userId);
  };

  const getUserPosts = (userId) => {
    return posts.filter((post) => post.userId === userId).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  };

  const getFollowersCount = (userId) => {
    return follows.filter((follow) => follow.followingId === userId).length;
  };
  const getFollowingCount = (userId) => {
    return follows.filter((follow) => follow.followerId === userId).length;
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        posts,
        comments,
        likes,
        follows,
        login,
        register,
        logout,
        createPost,
        updatePost,
        deletePost,
        addComment,
        deleteComment,
        toggleLike,
        toggleFollow,
        updateProfile,
        isFollowing,
        hasLiked,
        getPostLikes,
        getPostComments,
        getUserById,
        getUserPosts,
        getFollowersCount,
        getFollowingCount,
        isInitialized,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}