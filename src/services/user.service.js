const db = require("../config/database");
const AppError = require("../utils/AppError");

const findById = async (id) => {
    const sql = `SELECT id, full_name, email, phone, role FROM users WHERE id = ?`;
    const [result] = await db.execute(sql, [id]);
    return result[0];
};

exports.getProfile = async (userId) => {
    const user = await findById(userId);

    if (!user) {
        throw new AppError("User not found", 404);
    }
    return {
        success: true,
        user
    };
};

exports.updateProfile = async (userId, data) => {
    const user = await findById(userId);
    if (!user) {
        throw new AppError("User not found", 404);
    }

    const sql = `UPDATE users SET full_name = ?, phone = ? WHERE id = ?`;
    await db.execute(sql, [data.full_name, data.phone, userId]);

    return {
        success: true,
        message: "Profile updated successfully"
    };
};

exports.deleteUser = async (userId) => {
    const user = await findById(userId);
    if (!user) {
        throw new AppError("User not found", 404);
    }

    const sql = `DELETE FROM users WHERE id = ?`;
    await db.execute(sql, [userId]);

    return {
        success: true,
        message: "Account deleted successfully"
    };
};