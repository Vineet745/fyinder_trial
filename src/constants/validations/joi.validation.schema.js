const Joi = require('joi');

const userType = Joi.string().valid('student', 'university').default('student');

const userSchema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    phone: Joi.string().optional(),
    dob: Joi.date().optional(),
    password: Joi.string().min(6).required(),
    type: userType
});

const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    type: userType
});

const universitySchema = Joi.object({
    name: Joi.string().trim().max(255).required(),
    slug: Joi.string().trim().max(255).required(),
    description: Joi.string().optional().allow('', null),
    country_id: Joi.number().integer().required(),
    state_id: Joi.number().integer().required(),
    city_id: Joi.number().integer().required(),
    address: Joi.string().optional().allow('', null),
    website: Joi.string().uri().max(500).optional().allow('', null),
    email: Joi.string().email().max(255).required(),
    phone: Joi.string().max(30).optional().allow('', null),
    logo: Joi.string().uri().max(500).optional().allow('', null),
    status: Joi.string()
        .valid('active', 'inactive', 'pending')
        .default('pending'),
    type: userType.default('university')
});


const programSchema = Joi.object({
    name: Joi.string().trim().max(255).required(),
    description: Joi.string().optional().allow('', null),
    degree_level: Joi.string().valid('bachelor', 'master', 'phd').required(),
    duration: Joi.number().integer().required(),
    tution_fee: Joi.number().precision(2).required(),
    university_id: Joi.number().integer().required(),
    status: Joi.string()
})

module.exports = { userSchema, loginSchema , universitySchema, programSchema};