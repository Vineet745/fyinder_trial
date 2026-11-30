const authorize = (...allowedTypes) => {
    return (req, res, next) => {
        console.log('allowedTypes', allowedTypes);
        console.log('req.userType', req.userType);

        if (!allowedTypes.includes(req.userType)) {
            return res.status(403).json({
                status: 'error',
                message: 'You are not authorized to perform this action'
            });
        }

        next();
    };
};

module.exports = authorize;