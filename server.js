// const express = require('express');
// const app = express();
require('dotenv').config();
const app = require('./src/index.js');
const { connectRedis } = require('./src/config/redis.js')
const PORT = process.env.PORT || 5500;

const startServer = async () => {
  try {
    await connectRedis();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();