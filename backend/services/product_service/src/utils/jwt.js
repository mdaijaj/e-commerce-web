const jwt = require("jsonwebtoken");

const {
    jwtAccessSecret,
    jwtRefreshSecret,
    accessTokenExpiresIn,
    refreshTokenExpiresIn
} = require("../config/env");

function generateAccessToken(payload) {
    return jwt.sign(payload, jwtAccessSecret, {
        expiresIn: accessTokenExpiresIn
    });
}

function generateRefreshToken(payload) {
    return jwt.sign(payload, jwtRefreshSecret, {
        expiresIn: refreshTokenExpiresIn
    });
}

function verifyAccessToken(token) {
    return jwt.verify(token, jwtAccessSecret);
}

function verifyRefreshToken(token) {
    return jwt.verify(token, jwtRefreshSecret);
}

module.exports = {
    generateAccessToken,
    generateRefreshToken,
    verifyAccessToken,
    verifyRefreshToken
};