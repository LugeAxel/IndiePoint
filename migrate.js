import fs from 'fs';
import path from 'path';
import { MongoClient, ObjectId } from 'mongodb';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import dns from "node:dns/promises";
console.log(await dns.getServers());
// [ '127.0.0.53' ]
dns.setServers(["1.1.1.1"]);

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/indiepoint';

const migrateGames = async () => {
  let client;
  try {
    // Connect to MongoDB
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    console.log('✅ Connected to MongoDB Atlas');

    const db = client.db('indiepoint');
    const gamesCollection = db.collection('games');
    const usersCollection = db.collection('users');

    // Check if games already exist
    const existingGames = await gamesCollection.countDocuments();
    if (existingGames > 0) {
      console.log(`⚠️  ${existingGames} games already exist in the database. Skipping migration.`);
      return;
    }

    // Load games from JSON file
    const gamesFilePath = path.join(__dirname, './server/data/games.json');
    const gamesData = JSON.parse(fs.readFileSync(gamesFilePath, 'utf8'));

    // Create a default developer user
    let developerUser = await usersCollection.findOne({ email: 'developer@indiepoint.com' });
    if (!developerUser) {
      const result = await usersCollection.insertOne({
        email: 'developer@indiepoint.com',
        username: 'IndiePoint_Developer',
        password: 'demo1234',
        token: `token-default-${Date.now()}`,
        createdAt: new Date(),
        role: 'developer'
      });
      developerUser = { _id: result.insertedId };
      console.log('👤 Created default developer user');
    }

    // Migrate games
    const migratedGames = gamesData.games.map(game => ({
      ...game,
      developerId: developerUser._id,
      downloads: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    }));

    const result = await gamesCollection.insertMany(migratedGames);
    console.log(`✅ Successfully migrated ${result.insertedIds.length} games to MongoDB`);

    // Create indexes
    await gamesCollection.createIndex({ developerId: 1 });
    await gamesCollection.createIndex({ title: 'text', description: 'text' });
    await usersCollection.createIndex({ email: 1 }, { unique: true });
    console.log('📊 Created database indexes');

  } catch (error) {
    console.error('❌ Migration error:', error.message);
    process.exit(1);
  } finally {
    if (client) {
      await client.close();
      console.log('🔌 Closed database connection');
    }
  }
};

// Run migration
migrateGames();
