const { redisClient } = require("../config/redis")

const setCache = async (key, data, expiry = 300) => {
    await redisClient.set(key, JSON.stringify(data), {
        EX: expiry
    })
}

const getCache = async (key) => {
    const data = await redisClient.get(key)
    return data ? JSON.parse(data) : null
}

const deleteCache = async (key) => {
    await redisClient.del(key);
}


module.exports = {
    setCache,
    getCache,
    deleteCache
};