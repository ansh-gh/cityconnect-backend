const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/database");
const AppError =require("../utils/AppError");


const findByEmail = async (email) => {
    const sql = `SELECT * FROM users WHERE email = ?`;
    const [rows] = await db.execute(sql, [email]);
    return rows[0];
};

const findByPhone = async (phone) => {
    const sql = `SELECT * FROM users WHERE phone = ?`;
    const [rows] = await db.execute(sql, [phone]);
    return rows[0];
};

exports.register = async (data) => {
    const existingEmail = await findByEmail(data.email);
    if (existingEmail) {
        throw new AppError("Email already exists", 400);
    }

    const existingPhone = await findByPhone(data.phone);
    if (existingPhone) {
        throw new AppError("Phone already exists", 400);
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const sql = `INSERT INTO users(full_name, email, phone, password, role) VALUES(?, ?, ?, ?, ?)`;
    const [result] = await db.execute(sql, [
        data.full_name,
        data.email,
        data.phone,
        hashedPassword,
        "user"
    ]);

    const userId = result.insertId;

    const token = jwt.sign(
        { id: userId, role: "user" },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
    );

    return {
        success: true,
        message: "Registration successful",
        token
    };
};

exports.login = async (data) => {
    const user = await findByEmail(data.email);
    if (!user) {
        throw new AppError("Invalid email or password", 401);
    }

    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) {
        throw new AppError("Invalid email or password", 401);
    }

    const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
    );

    return {
        success: true,
        message: "Login successful",
        token,
        user: {
            id: user.id,
            full_name: user.full_name,
            email: user.email,
            role: user.role
        }
    };
};