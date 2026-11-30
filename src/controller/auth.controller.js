
const bcrypt = require('bcrypt');
const catchAsync = require('../utils/catchAsync');
const apiStatus = require('../constants/apiStatus');
const { messages } = require('../constants/messages');
const jwt = require('jsonwebtoken');
const { userSchema, loginSchema } = require('../constants/validations/joi.validation.schema');
const AppError = require('../utils/AppError');
const userModels = require('../utils/customImport');



const signup = catchAsync(async (req, res) => {

    const { error, value } = userSchema.validate(req.body);
    if (error) {
        throw AppError(error.details[0].message, apiStatus.badRequest);
    }
    const { name, email, phone, dob, password } = value;
    const type = req.body.type;

    if (!type) {
        res.status(apiStatus.badRequest).json({
            message: "User type is required",
            status: 'error',
            statusCode: apiStatus.badRequest
        });
        return;
    }
    const Model = userModels[type];

    if (!Model) {
        throw AppError(messages.invalidUserType, apiStatus.badRequest);
    }

    const existingUser = await Model.findOne({ where: { email } });

    if (existingUser) {
        throw AppError(messages.userAlreadyExists, apiStatus.conflict);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await Model.create({
        name,
        email,
        phone,
        dob,
        password: hashedPassword,
        type
    });

    const { id } = newUser;

    res.status(apiStatus.created).json({
        message: messages.userCreated,
        status: 'success',
        data: {
            id,
            name,
            email,
            phone,
            dob
        }
    });
})


const login = catchAsync(async (req, res) => {

    const { error, value } = loginSchema.validate(req.body);
    const type = req.body.type;

    if (!type) {
        throw AppError(messages.invalidUserType, apiStatus.badRequest);
    }

    if (error) {
        throw AppError(error.details[0].message, apiStatus.badRequest);
    }

    const { email, password } = value;

    const Model = userModels[type];

    if (!Model) {
        throw AppError(messages.invalidUserType, apiStatus.badRequest);
    }

    const user = await Model.findOne({ where: { email } });
    if (!user) {
        throw AppError(messages.userNotFound, apiStatus.notFound);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw AppError(messages.invalidPassword, apiStatus.badRequest);
    }


    const token = jwt.sign({ id: user.id, email: user.email, type: type }, process.env.JWT_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign({ id: user.id, email: user.email, type: type }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });


    await Model.update({ access_token: token, refresh_token: refreshToken }, { where: { id: user.id } });

    res.json({
        message: 'Login successful',
        status: 'success',
        data: {
            accessToken: token,
            refreshToken: refreshToken
        }
    });
})

module.exports = { signup, login };