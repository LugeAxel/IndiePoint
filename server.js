import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { MongoClient, ObjectId } from 'mongodb';
import dotenv from 'dotenv';
import dns from "node:dns/promises";
import bcrypt from 'bcrypt';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import xss from 'xss';
console.log(await dns.getServers());
// [ '127.0.0.53' ]
dns.setServers(["1.1.1.1"]);

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB Connection URI
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/indiepoint';

let db;
let usersCollection;
let gamesCollection;

const fallbackDemoUser = {
  _id: new ObjectId('000000000000000000000001'),
  email: 'developer@indiepoint.com',
  username: 'Developer',
  password: 'demo1234',
  role: 'developer',
  token: 'demo-token'
};

const loadGamesFromFile = () => {
  try {
    const gamesFilePath = path.join(__dirname, './server/data/games.json');
    const fileData = fs.readFileSync(gamesFilePath, 'utf8');
    const json = JSON.parse(fileData);
    return json.games || [];
  } catch (error) {
    console.error('Error loading games from file:', error);
    return [];
  }
};

// Helper function to calculate average rating from ratings array
const calculateAverageRating = (ratings) => {
  if (!ratings || ratings.length === 0) return 0;
  const sum = ratings.reduce((total, r) => total + (r.rating || 0), 0);
  return (sum / ratings.length).toFixed(1);
};

// Middleware
app.use(helmet({ contentSecurityPolicy: false })); // Basic security headers, disable CSP for now to not break external images
app.use(compression()); // Compress responses
app.use(cors());
app.use(express.json({ limit: '5mb' })); // Reduced payload size for security
app.use(express.urlencoded({ limit: '5mb' }));

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: { error: 'Too many requests, please try again later.' }
});

const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20, // limit each IP to 20 login/register requests per hour
  message: { error: 'Too many authentication attempts, please try again later.' }
});

app.use('/api/', apiLimiter);
app.use('/api/auth/', authLimiter);

// Serve static files from public folder
app.use(express.static(path.join(__dirname, './public')));

// Serve assets folder
app.use(express.static(path.join(__dirname, './src/assets')));

// Connect to MongoDB
const connectDB = async () => {
  try {
    const client = new MongoClient(MONGODB_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });
    await client.connect();

    db = client.db('indiepoint');
    usersCollection = db.collection('users');
    gamesCollection = db.collection('games');

    // Create indexes
    await usersCollection.createIndex({ email: 1 }, { unique: true });
    await gamesCollection.createIndex({ developerId: 1 });
    await gamesCollection.createIndex({ title: 'text', description: 'text' });

    console.log('Connected to MongoDB Atlas');
    return true;
  } catch (error) {
    console.warn('MongoDB connection error:', error.message);
    console.warn('Server will start in demo mode. Some features will not work.');
    return false;
  }
};

// Initialize DB on startup
let dbConnected = false;
connectDB().then(connected => {
  dbConnected = connected;
});

// Authentication middleware
const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token required' });
  }

  if (!dbConnected) {
    if (token === fallbackDemoUser.token) {
      req.user = fallbackDemoUser;
      return next();
    }
    return res.status(503).json({ error: 'Database not connected' });
  }

  try {
    // For now, we'll validate token format (in production, use JWT)
    const user = await usersCollection.findOne({ token });
    if (!user) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(403).json({ error: 'Invalid token' });
  }
};

// Developer authorization middleware
const authorizeDeveloper = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  if (req.user.role !== 'developer') {
    return res.status(403).json({ error: 'Developer access required. Only developers can access this resource.' });
  }

  next();
};

// ===== GAMES ROUTES =====

// Get all games
app.get('/api/games', async (req, res) => {
  try {
    const searchQuery = req.query.search;
    let query = {};
    let games = [];

    if (!dbConnected || !gamesCollection) {
      games = loadGamesFromFile();
    } else {
      if (searchQuery) {
        query = { $text: { $search: searchQuery } };
      }
      games = await gamesCollection.find(query)
        .project({ title: 1, description: 1, price: 1, image: 1, platforms: 1, developer: 1, ratings: 1, esrb: 1, _id: 1, cardType: 1, bgColor: 1, category: 1 })
        .toArray();
    }

    if (searchQuery) {
      games = games.filter(game =>
        game.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        game.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Normalize IDs and calculate average rating for consistency
    games = games.map(game => ({
      ...game,
      id: game._id?.toString() || game.id,
      averageRating: calculateAverageRating(game.ratings),
      ratingCount: game.ratings ? game.ratings.length : 0
    }));

    res.json(games);
  } catch (error) {
    console.error('Error fetching games:', error);
    res.status(500).json({ error: 'Failed to fetch games' });
  }
});



// Get single game by ID
app.get('/api/games/:id', async (req, res) => {
  try {
    const gameId = req.params.id;

    // Check if gameId is a valid MongoDB ObjectId (24-char hex string)
    const isValidObjectId = /^[0-9a-f]{24}$/i.test(gameId);

    if (!dbConnected || !gamesCollection || !isValidObjectId) {
      const games = loadGamesFromFile();
      const game = games.find(g => g.id?.toString() === gameId || g._id?.toString() === gameId);
      if (!game) {
        return res.status(404).json({ error: 'Game not found' });
      }
      return res.json(game);
    }

    const game = await gamesCollection.findOne({ _id: new ObjectId(gameId) });

    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }

    // Calculate average rating and add computed fields
    const gameWithRating = {
      ...game,
      id: game._id?.toString(),
      averageRating: calculateAverageRating(game.ratings),
      ratingCount: game.ratings ? game.ratings.length : 0
    };

    res.json(gameWithRating);
  } catch (error) {
    console.error('Error fetching game:', error);
    res.status(500).json({ error: 'Failed to fetch game' });
  }
});

// Upload/Create new game
app.post('/api/games/upload', authenticateToken, authorizeDeveloper, async (req, res) => {
  try {
    const {
      title,
      description,
      pricingType,
      price,
      donationMinimum,
      image,
      gallery,
      platforms,
      esrb,
      features,
      downloadUrl,
      downloads = 0,
      fileSize,
      version,
      descriptionGif,
      featuresGif,
      bgColor,
      descriptionBg,
      category
    } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    if (!pricingType || !['free', 'donation', 'must-pay'].includes(pricingType)) {
      return res.status(400).json({ error: 'Invalid pricing type' });
    }

    // Validate price for must-pay games
    if (pricingType === 'must-pay' && (!price || parseFloat(price) <= 0)) {
      return res.status(400).json({ error: 'Price required for must-pay games' });
    }

    const newGame = {
      title: xss(title),
      description: xss(description),
      pricingType: pricingType,
      price: pricingType === 'free' ? 'FREE' : xss(price),
      donationMinimum: pricingType === 'donation' ? parseFloat(donationMinimum) || 0 : null,
      image,
      gallery: gallery && Array.isArray(gallery) ? gallery : [],
      platforms: platforms || [],
      esrb: xss(esrb) || 'E',
      features: features ? features.map(f => xss(f)) : [],
      developer: req.user.username,
      developerId: req.user._id,
      ratings: [],
      downloads: parseInt(downloads),
      fileUrl: downloadUrl || null,
      fileSize: fileSize || null,
      version: version || '1.0.0',
      descriptionGif: descriptionGif || '',
      featuresGif: featuresGif || '',
      bgColor: bgColor || 'bg-slate-900',
      descriptionBg: descriptionBg || '',
      category: xss(category) || 'Action',
      createdAt: new Date(),
      updatedAt: new Date(),
      cardType: 'default',
      animationType: 'rotate-flip',
      uploadedBy: req.user.username
    };



    const result = await gamesCollection.insertOne(newGame);
    const createdGame = {
      ...newGame,
      _id: result.insertedId,
      id: result.insertedId.toString(),
      averageRating: 0,
      ratingCount: 0
    };
    res.json({
      success: true,
      message: 'Game uploaded successfully',
      gameId: result.insertedId,
      game: createdGame
    });
  } catch (error) {
    console.error('Error uploading game:', error);
    res.status(500).json({ error: 'Failed to upload game' });
  }
});

// Update game
app.put('/api/games/:id', authenticateToken, authorizeDeveloper, async (req, res) => {
  try {
    const gameIdParam = req.params.id;
    const isValidObjectId = /^[0-9a-f]{24}$/i.test(gameIdParam);

    if (!isValidObjectId) {
      return res.status(400).json({ error: 'Invalid game ID format' });
    }

    const gameId = new ObjectId(gameIdParam);
    const game = await gamesCollection.findOne({ _id: gameId });

    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }

    if (game.developerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const {
      title,
      description,
      pricingType,
      price,
      donationMinimum,
      image,
      gallery,
      platforms,
      esrb,
      features,
      developer,
      fileUrl,
      fileSize,
      version,
      descriptionGif,
      featuresGif,
      bgColor,
      descriptionBg,
      category
    } = req.body;

    const updatedGame = {
      ...game,
      title: title ? xss(title) : game.title,
      description: description ? xss(description) : game.description,
      pricingType: pricingType || game.pricingType,
      price: price !== undefined ? xss(price) : game.price,
      donationMinimum: donationMinimum !== undefined ? parseFloat(donationMinimum) : game.donationMinimum,
      image: image || game.image,
      gallery: gallery && Array.isArray(gallery) ? gallery : game.gallery || [],
      platforms: platforms || game.platforms,
      esrb: esrb ? xss(esrb) : game.esrb,
      features: features ? features.map(f => xss(f)) : game.features,
      developer: developer ? xss(developer) : game.developer,
      fileUrl: fileUrl || game.fileUrl,
      fileSize: fileSize || game.fileSize,
      version: version || game.version,
      descriptionGif: descriptionGif !== undefined ? descriptionGif : game.descriptionGif,
      featuresGif: featuresGif !== undefined ? featuresGif : game.featuresGif,
      bgColor: bgColor !== undefined ? bgColor : game.bgColor,
      descriptionBg: descriptionBg !== undefined ? descriptionBg : game.descriptionBg,
      category: category ? xss(category) : game.category,
      updatedAt: new Date()
    };

    const result = await gamesCollection.updateOne(
      { _id: gameId },
      { $set: updatedGame }
    );

    const responseGame = {
      ...updatedGame,
      averageRating: calculateAverageRating(updatedGame.ratings),
      ratingCount: updatedGame.ratings ? updatedGame.ratings.length : 0
    };

    res.json({
      success: true,
      message: 'Game updated successfully',
      game: responseGame
    });
  } catch (error) {
    console.error('Error updating game:', error);
    res.status(500).json({ error: 'Failed to update game' });
  }
});

// Delete game
app.delete('/api/games/:id', authenticateToken, authorizeDeveloper, async (req, res) => {
  try {
    const gameIdParam = req.params.id;
    const isValidObjectId = /^[0-9a-f]{24}$/i.test(gameIdParam);

    if (!isValidObjectId) {
      return res.status(400).json({ error: 'Invalid game ID format' });
    }

    const gameId = new ObjectId(gameIdParam);
    const game = await gamesCollection.findOne({ _id: gameId });

    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }

    if (game.developerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await gamesCollection.deleteOne({ _id: gameId });
    res.json({ success: true, message: 'Game deleted successfully' });
  } catch (error) {
    console.error('Error deleting game:', error);
    res.status(500).json({ error: 'Failed to delete game' });
  }
});

// Get developer's games
app.get('/api/developer/games', authenticateToken, authorizeDeveloper, async (req, res) => {
  try {
    const games = await gamesCollection
      .find({ developerId: req.user._id })
      .toArray();

    // Add calculated ratings
    const gamesWithRatings = games.map(game => ({
      ...game,
      id: game._id?.toString(),
      averageRating: calculateAverageRating(game.ratings),
      ratingCount: game.ratings ? game.ratings.length : 0
    }));

    res.json(gamesWithRatings);
  } catch (error) {
    console.error('Error fetching developer games:', error);
    res.status(500).json({ error: 'Failed to fetch games' });
  }
});

// Add or update user rating for a game (with optional comment)
app.post('/api/games/:id/rate', async (req, res) => {
  try {
    const gameIdParam = req.params.id;
    const { userId, username, rating, comment } = req.body;

    if (!userId || rating === undefined) {
      return res.status(400).json({ error: 'userId and rating are required' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    // Check if gameId is a valid MongoDB ObjectId
    const isValidObjectId = /^[0-9a-f]{24}$/i.test(gameIdParam);
    if (!isValidObjectId) {
      return res.status(400).json({ error: 'Invalid game ID format' });
    }

    const gameId = new ObjectId(gameIdParam);
    const game = await gamesCollection.findOne({ _id: gameId });

    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }

    // Initialize ratings array if it doesn't exist
    if (!game.ratings) {
      game.ratings = [];
    }

    // Find if user already rated this game
    const existingRatingIndex = game.ratings.findIndex(r => r.userId === userId);

    const ratingEntry = {
      userId,
      username: username ? xss(username) : 'Anonymous',
      rating: parseFloat(rating),
      comment: comment ? xss(comment) : '',
      createdAt: new Date()
    };

    if (existingRatingIndex > -1) {
      // Update existing rating
      game.ratings[existingRatingIndex] = ratingEntry;
    } else {
      // Add new rating
      game.ratings.push(ratingEntry);
    }

    // Update game in database
    await gamesCollection.updateOne(
      { _id: gameId },
      { $set: { ratings: game.ratings, updatedAt: new Date() } }
    );

    const averageRating = calculateAverageRating(game.ratings);

    res.json({
      success: true,
      message: 'Rating added successfully',
      averageRating: parseFloat(averageRating),
      ratingCount: game.ratings.length,
      ratings: game.ratings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    });
  } catch (error) {
    console.error('Error adding rating:', error);
    res.status(500).json({ error: 'Failed to add rating' });
  }
});

// Increment download count
app.post('/api/games/:id/download', async (req, res) => {
  try {
    const gameIdParam = req.params.id;
    const isValidObjectId = /^[0-9a-f]{24}$/i.test(gameIdParam);
    if (!isValidObjectId) {
      return res.status(400).json({ error: 'Invalid game ID format' });
    }

    const gameId = new ObjectId(gameIdParam);
    const result = await gamesCollection.updateOne(
      { _id: gameId },
      { $inc: { downloads: 1 } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Game not found' });
    }

    res.json({ success: true, message: 'Download count incremented' });
  } catch (error) {
    console.error('Error incrementing download count:', error);
    res.status(500).json({ error: 'Failed to process download' });
  }
});

// Get all ratings for a game
app.get('/api/games/:id/ratings', async (req, res) => {
  try {
    const gameIdParam = req.params.id;

    // Check if gameId is a valid MongoDB ObjectId
    const isValidObjectId = /^[0-9a-f]{24}$/i.test(gameIdParam);
    if (!isValidObjectId) {
      return res.status(400).json({ error: 'Invalid game ID format' });
    }

    const gameId = new ObjectId(gameIdParam);
    const game = await gamesCollection.findOne({ _id: gameId });

    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }

    const ratings = game.ratings || [];
    const averageRating = calculateAverageRating(ratings);

    res.json({
      averageRating: parseFloat(averageRating),
      ratingCount: ratings.length,
      ratings: ratings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    });
  } catch (error) {
    console.error('Error fetching ratings:', error);
    res.status(500).json({ error: 'Failed to fetch ratings' });
  }
});

// ===== AUTH ROUTES =====

// User Registration
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, username } = req.body;

    if (!email || !password || !username) {
      return res.status(400).json({ error: 'Email, password, and username are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Check if user exists
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password with bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);
    const token = `token-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newUser = {
      email: xss(email),
      username: xss(username),
      password: hashedPassword,
      token,
      wishlist: [],
      createdAt: new Date(),
      role: 'user'
    };

    const result = await usersCollection.insertOne(newUser);

    res.json({
      success: true,
      message: 'Registration successful',
      user: {
        id: result.insertedId,
        email: newUser.email,
        username: newUser.username,
        role: newUser.role
      },
      token
    });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// User Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    if (!dbConnected) {
      if (email === fallbackDemoUser.email && password === fallbackDemoUser.password) {
        return res.json({
          success: true,
          message: 'Login successful',
          user: {
            id: fallbackDemoUser._id,
            email: fallbackDemoUser.email,
            username: fallbackDemoUser.username,
            role: fallbackDemoUser.role || 'developer'
          },
          token: fallbackDemoUser.token
        });
      }
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Find user by email
    const user = await usersCollection.findOne({ email });

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Compare password — support both bcrypt hashed and legacy plain-text
    let passwordMatch = false;
    if (user.password.startsWith('$2b$') || user.password.startsWith('$2a$')) {
      passwordMatch = await bcrypt.compare(password, user.password);
    } else {
      // Legacy plain-text password — compare directly, then auto-hash
      passwordMatch = (user.password === password);
      if (passwordMatch) {
        const hashedPassword = await bcrypt.hash(password, 10);
        await usersCollection.updateOne(
          { _id: user._id },
          { $set: { password: hashedPassword } }
        );
      }
    }

    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = `token-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Update user token
    await usersCollection.updateOne(
      { _id: user._id },
      { $set: { token, lastLogin: new Date() } }
    );

    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
        role: user.role || 'user'
      },
      token
    });
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// User Logout
app.post('/api/auth/logout', authenticateToken, async (req, res) => {
  try {
    await usersCollection.updateOne(
      { _id: req.user._id },
      { $set: { token: null } }
    );
    res.json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Logout failed' });
  }
});

// Get current user
app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const user = await usersCollection.findOne({ _id: req.user._id });
    res.json({
      id: user._id,
      email: user.email,
      username: user.username,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// ===== WISHLIST ROUTES =====

// Toggle game in user's wishlist
app.post('/api/wishlist/toggle', authenticateToken, async (req, res) => {
  try {
    const { gameId } = req.body;
    if (!gameId) {
      return res.status(400).json({ error: 'gameId is required' });
    }

    const user = await usersCollection.findOne({ _id: req.user._id });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const wishlist = user.wishlist || [];
    const index = wishlist.indexOf(gameId);
    let added = false;

    if (index > -1) {
      wishlist.splice(index, 1);
    } else {
      wishlist.push(gameId);
      added = true;
    }

    await usersCollection.updateOne(
      { _id: req.user._id },
      { $set: { wishlist } }
    );

    res.json({ success: true, added, wishlist });
  } catch (error) {
    console.error('Error toggling wishlist:', error);
    res.status(500).json({ error: 'Failed to update wishlist' });
  }
});

// Get current user's wishlist (array of game IDs)
app.get('/api/wishlist', authenticateToken, async (req, res) => {
  try {
    const user = await usersCollection.findOne({ _id: req.user._id });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ wishlist: user.wishlist || [] });
  } catch (error) {
    console.error('Error fetching wishlist:', error);
    res.status(500).json({ error: 'Failed to fetch wishlist' });
  }
});

// Get full game objects for user's wishlist
app.get('/api/wishlist/games', authenticateToken, async (req, res) => {
  try {
    const user = await usersCollection.findOne({ _id: req.user._id });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const wishlist = user.wishlist || [];
    if (wishlist.length === 0) {
      return res.json([]);
    }

    const objectIds = wishlist
      .filter(id => /^[0-9a-f]{24}$/i.test(id))
      .map(id => new ObjectId(id));

    const games = await gamesCollection.find({ _id: { $in: objectIds } }).toArray();
    const gamesWithRatings = games.map(game => ({
      ...game,
      id: game._id?.toString(),
      averageRating: calculateAverageRating(game.ratings),
      ratingCount: game.ratings ? game.ratings.length : 0
    }));

    res.json(gamesWithRatings);
  } catch (error) {
    console.error('Error fetching wishlist games:', error);
    res.status(500).json({ error: 'Failed to fetch wishlist games' });
  }
});

// ===== PASSWORD MIGRATION =====

// One-time endpoint to hash all existing plain-text passwords
app.post('/api/migrate-passwords', async (req, res) => {
  try {
    if (!dbConnected) {
      return res.status(503).json({ error: 'Database not connected' });
    }

    const users = await usersCollection.find({}).toArray();
    let migrated = 0;

    for (const user of users) {
      if (user.password && !user.password.startsWith('$2b$') && !user.password.startsWith('$2a$')) {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        await usersCollection.updateOne(
          { _id: user._id },
          { $set: { password: hashedPassword } }
        );
        migrated++;
      }
    }

    res.json({ success: true, message: `Migrated ${migrated} passwords`, total: users.length });
  } catch (error) {
    console.error('Error migrating passwords:', error);
    res.status(500).json({ error: 'Migration failed' });
  }
});

// ===== USER PROFILE ROUTES =====

// Get user profile
app.get('/api/user/profile', authenticateToken, async (req, res) => {
  try {
    const user = await usersCollection.findOne({ _id: req.user._id });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      id: user._id,
      email: user.email,
      username: user.username,
      role: user.role,
      avatar: user.avatar || null,
      bio: user.bio || '',
      website: user.website || '',
      socialLinks: user.socialLinks || { twitter: '', discord: '', youtube: '' },
      preferences: user.preferences || { theme: 'dark', notifications: true }
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update user profile
app.put('/api/user/profile', authenticateToken, async (req, res) => {
  try {
    const { avatar, bio, website, socialLinks, preferences } = req.body;

    const updateData = {
      updatedAt: new Date()
    };

    if (avatar !== undefined) updateData.avatar = avatar;
    if (bio !== undefined) updateData.bio = xss(bio);
    if (website !== undefined) updateData.website = xss(website);
    if (socialLinks !== undefined) {
      updateData.socialLinks = {
        twitter: xss(socialLinks.twitter || ''),
        discord: xss(socialLinks.discord || ''),
        youtube: xss(socialLinks.youtube || '')
      };
    }
    if (preferences !== undefined) updateData.preferences = preferences;

    await usersCollection.updateOne(
      { _id: req.user._id },
      { $set: updateData }
    );

    const updatedUser = await usersCollection.findOne({ _id: req.user._id });

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: updatedUser._id,
        email: updatedUser.email,
        username: updatedUser.username,
        avatar: updatedUser.avatar || null,
        bio: updatedUser.bio || '',
        website: updatedUser.website || '',
        socialLinks: updatedUser.socialLinks || {},
        preferences: updatedUser.preferences || {}
      }
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// ===== DEVELOPER EARNINGS ROUTES =====

// Get developer earnings settings
app.get('/api/developer/earnings', authenticateToken, authorizeDeveloper, async (req, res) => {
  try {
    const user = await usersCollection.findOne({ _id: req.user._id });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      earnings: user.earnings || 0,
      totalEarnings: user.totalEarnings || 0,
      cashoutSettings: user.cashoutSettings || {
        method: 'none',
        paypalEmail: '',
        bankAccount: '',
        bankRoutingNumber: '',
        bankName: '',
        taxId: '',
        minimumCashout: 50
      },
      cashoutHistory: user.cashoutHistory || []
    });
  } catch (error) {
    console.error('Error fetching earnings:', error);
    res.status(500).json({ error: 'Failed to fetch earnings' });
  }
});

// Update developer cashout settings
app.put('/api/developer/earnings', authenticateToken, authorizeDeveloper, async (req, res) => {
  try {
    const { cashoutSettings } = req.body;

    if (!cashoutSettings) {
      return res.status(400).json({ error: 'Cashout settings are required' });
    }

    // Validate cashout method
    if (!['none', 'paypal', 'bank', 'crypto'].includes(cashoutSettings.method)) {
      return res.status(400).json({ error: 'Invalid cashout method' });
    }

    const updateData = {
      cashoutSettings: {
        method: cashoutSettings.method,
        paypalEmail: xss(cashoutSettings.paypalEmail || ''),
        bankAccount: xss(cashoutSettings.bankAccount || ''),
        bankRoutingNumber: xss(cashoutSettings.bankRoutingNumber || ''),
        bankName: xss(cashoutSettings.bankName || ''),
        taxId: xss(cashoutSettings.taxId || ''),
        minimumCashout: parseFloat(cashoutSettings.minimumCashout) || 50,
        cryptoAddress: xss(cashoutSettings.cryptoAddress || '')
      },
      updatedAt: new Date()
    };

    await usersCollection.updateOne(
      { _id: req.user._id },
      { $set: updateData }
    );

    res.json({
      success: true,
      message: 'Cashout settings updated successfully',
      cashoutSettings: updateData.cashoutSettings
    });
  } catch (error) {
    console.error('Error updating cashout settings:', error);
    res.status(500).json({ error: 'Failed to update cashout settings' });
  }
});

// Get developer statistics
app.get('/api/developer/stats', authenticateToken, authorizeDeveloper, async (req, res) => {
  try {
    const games = await gamesCollection
      .find({ developerId: req.user._id })
      .toArray();

    const totalDownloads = games.reduce((sum, game) => sum + (game.downloads || 0), 0);
    const totalRatings = games.reduce((sum, game) => sum + (game.ratings ? game.ratings.length : 0), 0);
    const avgRating = games.length > 0
      ? (games.reduce((sum, game) => sum + parseFloat(calculateAverageRating(game.ratings) || 0), 0) / games.length).toFixed(1)
      : 0;

    res.json({
      totalGames: games.length,
      totalDownloads,
      totalRatings,
      averageRating: parseFloat(avgRating),
      topGame: games.reduce((top, game) => {
        const gameRating = parseFloat(calculateAverageRating(game.ratings) || 0);
        const topRating = parseFloat(calculateAverageRating(top.ratings || []) || 0);
        return gameRating > topRating ? game : top;
      }, games[0] || {})
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', database: dbConnected ? 'Connected' : 'Disconnected' });
});

// Start server
app.listen(PORT, () => {
  console.log(`IndiePoint Backend Server running on http://localhost:${PORT}`);
  console.log(`Games API: http://localhost:${PORT}/api/games`);
  console.log(`Auth API: http://localhost:${PORT}/api/auth`);
  console.log(`Wishlist API: http://localhost:${PORT}/api/wishlist`);
});
