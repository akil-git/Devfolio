const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Post = require('./models/Post');
const Comment = require('./models/Comment');
const Like = require('./models/Like');
const Follow = require('./models/Follow');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    await Comment.deleteMany({});
    await Like.deleteMany({});
    await Follow.deleteMany({});
    console.log('Cleared existing data');

    // Create users with passwords
    const usersData = [
      {
        email: 'john@example.com',
        password: 'password123',
        name: 'John Doe',
        bio: 'Software developer and tech enthusiast. Love coding and coffee ☕',
        profilePicture: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
        createdAt: new Date('2024-01-15'),
      },
      {
        email: 'jane@example.com',
        password: 'password123',
        name: 'Jane Smith',
        bio: 'Designer | Travel enthusiast 🌍 | Making the world beautiful one pixel at a time',
        profilePicture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
        createdAt: new Date('2024-02-10'),
      },
      {
        email: 'alex@example.com',
        password: 'password123',
        name: 'Alex Johnson',
        bio: 'Photographer | Nature lover 📸 | Capturing moments that matter',
        profilePicture: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
        createdAt: new Date('2024-03-05'),
      },
    ];

    const users = await User.create(usersData);
    console.log(`Created ${users.length} users`);

    // Create posts
    const postsData = [
      {
        userId: users[1]._id,
        content: 'Just finished an amazing design project! The client loved it 🎨✨',
        imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
        createdAt: new Date('2024-12-15T10:30:00'),
        updatedAt: new Date('2024-12-15T10:30:00'),
      },
      {
        userId: users[0]._id,
        content: 'Beautiful day for coding! Working on a new React project with some exciting features.',
        createdAt: new Date('2024-12-15T14:20:00'),
        updatedAt: new Date('2024-12-15T14:20:00'),
      },
      {
        userId: users[2]._id,
        content: 'Captured this stunning sunset yesterday. Nature never ceases to amaze me! 🌅',
        imageUrl: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&h=600&fit=crop',
        createdAt: new Date('2024-12-14T18:45:00'),
        updatedAt: new Date('2024-12-14T18:45:00'),
      },
      {
        userId: users[1]._id,
        content: 'Coffee and creativity - the perfect combination for a productive morning! ☕',
        imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop',
        createdAt: new Date('2024-12-14T09:15:00'),
        updatedAt: new Date('2024-12-14T09:15:00'),
      },
    ];

    const posts = await Post.create(postsData);
    console.log(`Created ${posts.length} posts`);

    // Create comments
    const commentsData = [
      {
        postId: posts[0]._id,
        userId: users[0]._id,
        content: 'This looks fantastic! Great work!',
        createdAt: new Date('2024-12-15T11:00:00'),
      },
      {
        postId: posts[0]._id,
        userId: users[2]._id,
        content: 'Love the color palette! 🎨',
        createdAt: new Date('2024-12-15T12:30:00'),
      },
      {
        postId: posts[2]._id,
        userId: users[1]._id,
        content: 'Absolutely stunning! You have such a great eye for photography.',
        createdAt: new Date('2024-12-14T19:00:00'),
      },
    ];

    const comments = await Comment.create(commentsData);
    console.log(`Created ${comments.length} comments`);

    // Create likes
    const likesData = [
      {
        postId: posts[0]._id,
        userId: users[0]._id,
        createdAt: new Date('2024-12-15T10:45:00'),
      },
      {
        postId: posts[0]._id,
        userId: users[2]._id,
        createdAt: new Date('2024-12-15T11:15:00'),
      },
      {
        postId: posts[1]._id,
        userId: users[1]._id,
        createdAt: new Date('2024-12-15T14:30:00'),
      },
      {
        postId: posts[2]._id,
        userId: users[0]._id,
        createdAt: new Date('2024-12-14T19:05:00'),
      },
      {
        postId: posts[2]._id,
        userId: users[1]._id,
        createdAt: new Date('2024-12-14T19:10:00'),
      },
      {
        postId: posts[3]._id,
        userId: users[0]._id,
        createdAt: new Date('2024-12-14T09:45:00'),
      },
    ];

    const likes = await Like.create(likesData);
    console.log(`Created ${likes.length} likes`);

    // Create follows
    const followsData = [
      {
        followerId: users[0]._id,
        followingId: users[1]._id,
        createdAt: new Date('2024-12-01'),
      },
      {
        followerId: users[0]._id,
        followingId: users[2]._id,
        createdAt: new Date('2024-12-02'),
      },
      {
        followerId: users[1]._id,
        followingId: users[0]._id,
        createdAt: new Date('2024-12-03'),
      },
      {
        followerId: users[2]._id,
        followingId: users[1]._id,
        createdAt: new Date('2024-12-04'),
      },
    ];

    const follows = await Follow.create(followsData);
    console.log(`Created ${follows.length} follows`);

    console.log('✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
