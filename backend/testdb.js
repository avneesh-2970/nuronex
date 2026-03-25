// import mongoose from "mongoose";
// import dotenv from "dotenv";

// dotenv.config();

// const MONGO_URI = process.env.MONGO_URI;

// async function testConnection() {
//   try {
//     await mongoose.connect(MONGO_URI);
//     console.log("✅ MongoDB Connected Successfully!");
    
//     // Optional: show DB name
//     console.log("Database:", mongoose.connection.name);

//     process.exit(0);
//   } catch (error) {
//     console.error("❌ MongoDB Connection Failed:");
//     console.error(error.message);
//     process.exit(1);
//   }
// }

// testConnection();



// const { MongoClient, ServerApiVersion } = require('mongodb');
// const uri = "mongodb+srv://avneesh2970:Avneesh@2970@cluster0.basjgef.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// async function run() {
//   try {
//     // Connect the client to the server	(optional starting in v4.7)
//     await client.connect();
//     // Send a ping to confirm a successful connection
//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
//     // Ensures that the client will close when you finish/error
//     await client.close();
//   }
// }
// run().catch(console.dir);


import { MongoClient, ServerApiVersion } from "mongodb";

const uri = "mongodb://avneesh2970:Avneesh%402970@ac-eubsocc-shard-00-00.basjgef.mongodb.net:27017,ac-eubsocc-shard-00-01.basjgef.mongodb.net:27017,ac-eubsocc-shard-00-02.basjgef.mongodb.net:27017/?ssl=true&replicaSet=atlas-jyjugd-shard-0&authSource=admin&appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });

    console.log("✅ Connected to MongoDB!");
  } catch (err) {
    console.error("❌ Connection failed:");
    console.error(err.message);
  } finally {
    await client.close();
  }
}

run();