const jwt = require('jsonwebtoken');
const userModels = require('../utils/customImport');

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'User not Authorized' });
        }
        const token = authHeader.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'User not Authorized' });
        }


        const decodeToken = jwt.verify(token, process.env.JWT_SECRET);

        if (!decodeToken) {
            return res.status(401).json({ message: 'User not Authorized' });
        }
        const type = decodeToken.type

        const Model = userModels[type];

        await Model.findOne({ where: { id: decodeToken.id } });

        req.user = decodeToken;
        req.userType = type;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'User not Authorized' });
    }
}

module.exports = authMiddleware;