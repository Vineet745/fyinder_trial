const { user_student, user_university } = require('../../models');

const userModels = {
    student: user_student,
    university: user_university,
};

module.exports = userModels;