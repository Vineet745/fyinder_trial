const authController = require('./auth.controller');
const universityController = require('./university.controller');

const controller = {
    authController,
    universityController
};

module.exports = { controller };