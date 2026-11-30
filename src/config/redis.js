const { createClient } = require("redis");

const redisClient = createClient({
    url: "redis://localhost:6380"
});

// Listen for Redis errors
redisClient.on("error", (err) => {
    console.error("Redis Error:", err);
});

// Connect Redis
const connectRedis = async () => {
    try {
        await redisClient.connect();
        console.log("Redis Connected Successfully");
    } catch (error) {
        console.error("Redis Connection Failed:", error);
        throw error;
    }
};

module.exports = {
    redisClient,
    connectRedis
};