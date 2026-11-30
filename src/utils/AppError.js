
// class AppError extends Error {
//     constructor(message, statusCode = 500) {
//         super(message);

//         this.statusCode = statusCode;
//         this.status = "error";
//         this.isOperational = true;

//         Error.captureStackTrace(this, this.constructor);
//     }
// }

// module.exports = AppError;

const AppError = (message, statusCode = 500) => {
    const error = new Error(message);

    error.statusCode = statusCode;
    error.status = "error";

    return error;
};

module.exports = AppError;
