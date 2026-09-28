const pool = require("../config/db");

async function createSession({
    userId,
    refreshTokenHash,
    userAgent,
    ipAddress,
    expiresAt
}) {

    const result = await pool.query(
        `
        INSERT INTO sessions
        (
            user_id,
            refresh_token_hash,
            user_agent,
            ip_address,
            expires_at
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id
        `,
        [
            userId,
            refreshTokenHash,
            userAgent,
            ipAddress,
            expiresAt
        ]
    );

    return result.rows[0];
}

async function findSessionById(sessionId) {

    const result = await pool.query(
        `
        SELECT *
        FROM sessions
        WHERE id = $1
        `,
        [sessionId]
    );

    return result.rows[0];
}

async function revokeSession(sessionId) {

    await pool.query(
        `
        UPDATE sessions
        SET revoked_at = CURRENT_TIMESTAMP
        WHERE id = $1
        `,
        [sessionId]
    );
}

module.exports = {
    createSession,
    findSessionById,
    revokeSession
};