const db = require("../config/database");
const AppError = require("../utils/AppError");

exports.getAllPolls = async () => {
    const sql = `SELECT id, title, description, start_date, end_date, is_active, created_at
    FROM polls 
    WHERE is_active = 1
    ORDER BY created_at DESC`;
    const [polls] = await db.execute(sql);
    return polls;
};

exports.getPollById = async (pollId) => {
    const sql = `SELECT id, title, description, start_date, end_date, is_active
    FROM polls
    WHERE id = ?`;
    const [polls] = await db.execute(sql, [pollId]);

    if (polls.length === 0) {
        throw new AppError("Poll not found", 404);
    }

    const sqlOptions = `SELECT id, option_text FROM poll_options WHERE poll_id = ?`;
    const [options] = await db.execute(sqlOptions, [pollId]);

    return {
        ...polls[0],
        options
    };
};

exports.votePoll = async (pollId, userId, optionId) => {
    const sql = `SELECT * FROM polls WHERE id = ? AND is_active = 1`;
    const [polls] = await db.execute(sql, [pollId]);

    if (polls.length === 0) {
        throw new AppError("Poll not available", 404);
    }

    const sqlVoteCheck = `SELECT id FROM poll_votes WHERE poll_id = ? AND user_id = ?`;
    const [alreadyVoted] = await db.execute(sqlVoteCheck, [pollId, userId]);

    if (alreadyVoted.length > 0) {
        throw new AppError("You have already voted", 400);
    }

    const optionsSql = `SELECT id FROM poll_options WHERE id = ? AND poll_id = ?`;
    const [option] = await db.execute(optionsSql, [optionId, pollId]);

    if (option.length === 0) {
        throw new AppError("Invalid option", 400);
    }

    const voteSql = `INSERT INTO poll_votes (poll_id, option_id, user_id) VALUES (?, ?, ?)`;
    await db.execute(voteSql, [pollId, optionId, userId]);

    return {
        success: true,
        message: "Vote submitted successfully"
    };
};

exports.getPollResults = async (pollId) => {

    const sql = `SELECT id, title FROM polls WHERE id = ?`;
    const [polls] = await db.execute(sql, [pollId]);

    if (polls.length === 0) {
        throw new AppError("Poll not found", 404);
    }

    const sqlResults = `SELECT po.id, po.option_text, COUNT(pv.id) AS votes
        FROM poll_options po
        LEFT JOIN poll_votes pv
        ON pv.option_id = po.id
        WHERE po.poll_id = ?
        GROUP BY po.id
        `
    const [results] = await db.execute(sqlResults, [pollId]);

    return {
        poll: polls[0],
        results
    };
};