const apiStatus = require("../constants/apiStatus");
const { messages } = require("../constants/messages");
const catchAsync = require("../utils/catchAsync");
const { university, program } = require('../../models');
const { universitySchema, programSchema } = require("../constants/validations/joi.validation.schema");
const AppError = require("../utils/AppError");
const { getCache, setCache, deleteCache } = require("../services/cache.service");

const createUniversity = catchAsync(async (req, res) => {
    const { error, value } = universitySchema.validate(req.body);

    if (error) {
        throw AppError(error.details[0].message, apiStatus.badRequest);
    }

    const { email } = value;

    const existingUniversity = await university.findOne({ where: { email } });

    if (existingUniversity) {
        throw AppError(messages.userAlreadyExists, apiStatus.conflict);
    }
    await deleteCache("university:all")
    const newUniversity = await university.create(value);
    res.status(201).json({
        message: messages.userCreated,
        status: apiStatus.created,
        data: newUniversity
    });
})

const getUniversity = catchAsync(async (req, res) => {
    const { search, page = 1, limit = 10 } = req.query;

    const pageNumber = Number(page);
    const pageSize = Number(limit);
    const offset = (pageNumber - 1) * pageSize;

    const cachedUniversity = await getCache("university:all");

    if (cachedUniversity) {
        console.log("Data coming from Redis");

        return res.status(200).json({
            success: true,
            source: "redis",
            data: JSON.parse(cachedUniversity)
        });
    }

    const universities = await university.findAll({
        where: {
            status: 'active',
            ...search && {
                name: {
                    [Op.like]: `%${search.name}%`
                }
            },
        },
        include: [
            {
                model: program
            }
        ],
        offset: offset,
        limit: pageSize,
    });

    await setCache(
        "university:all",
        JSON.stringify(universities),
        3000
    );


    res.status(200).json({
        message: messages.universitiesFound,
        status: apiStatus.ok,
        data: universities
    });
});

const updateUniversity = catchAsync(async (req, res) => {
    const { id } = req.params;

    if (!id) {
        throw AppError(messages.userIdRequired, apiStatus.badRequest);
    }

    const university = await university.findByPk(id);
    if (!university) {
        throw AppError("University not found", apiStatus.notFound);
    }
    await university.update(req.body, { where: { id: university.id } });
    res.status(200).json({
        message: "University updated successfully",
        status: apiStatus.ok,
        data: university
    });
})

const deleteUniversity = catchAsync(async (req, res) => {
    const { id } = req.params;
    if (!id) {
        throw AppError(messages.userIdRequired, apiStatus.badRequest);
    }
    const universityRecord = await university.findByPk(id);
    if (!universityRecord) {
        throw AppError("University not found", apiStatus.notFound);
    }

    await university.destroy({ where: { id: universityRecord.id } });
    res.status(200).json({
        message: "University deleted successfully",
        status: apiStatus.ok,
    });
})

const createProgram = catchAsync(async (req, res) => {
    const { error, value } = programSchema.validate(req.body);
    if (error) {
        throw AppError(error.details[0].message, apiStatus.badRequest);
    }


    const newProgram = await program.create(value);
    res.status(201).json({
        message: messages.programCreated,
        status: apiStatus.created,
        data: newProgram
    });

})

const getProgram = catchAsync(async (req, res) => {
    const { search, page = 1, limit = 10 } = req.query;

    const programs = await program.findAll({
        include: [
            {
                model: university,
            }]
    });
    res.status(200).json({
        message: messages.programsFound,
        status: apiStatus.ok,
        data: programs
    });
});

module.exports = { createUniversity, getUniversity, updateUniversity, deleteUniversity, createProgram, getProgram };