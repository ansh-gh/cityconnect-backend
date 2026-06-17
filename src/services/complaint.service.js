const db = require("../config/database");
const AppError = require("../utils/AppError");

exports.createComplaint = async (userId, data) => {
    const ticketNo = "CC" + Date.now();
    const sql = `INSERT INTO complaints
        (
            ticket_no,
            user_id,
            title,
            description,
            category,
            latitude,
            longitude,
            address,
            image_url
        )
        VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const [result] = await db.execute(sql, [
        ticketNo,
        userId,
        data.title,
        data.description,
        data.category,
        data.latitude ?? null,
        data.longitude ?? null,
        data.address ?? null,
        data.image_url ?? null
    ]);

    const complaintId = result.insertId;
    const statusSql = `INSERT INTO complaint_status_history (complaint_id, status, remarks, updated_by) VALUES (?, ?, ?, ?)`
    await db.execute(statusSql,
        [
            complaintId,
            "submitted",
            "Complaint submitted successfully",
            null
        ]
    );

    return {
        success: true,
        message: "Complaint submitted successfully",
        ticket_no: ticketNo,
        complaint_id: complaintId
    };
};

exports.getMyComplaints = async (userId) => {
    const sql = `SELECT id, ticket_no, title, description, category, latitude, longitude, address, image_url, status, created_at FROM complaints WHERE user_id = ? ORDER BY created_at DESC`;
    const [result] = await db.execute(sql, [userId]);
    return {
        success: true,
        complaints: result
    };
};

exports.getComplaint = async (complaintId, userId) => {
    const sql = `SELECT id, ticket_no, title, description, category, latitude, longitude, address, image_url, status, created_at FROM complaints WHERE id = ? AND user_id = ?`;
    const [result] = await db.execute(sql, [complaintId, userId]);
    if (result.length === 0) {
        throw new AppError("Complaint not found", 404);
    }
    return {
        success: true,
        complaint: result[0]
    };
};

exports.updateComplaint = async (complaintId, userId, data) => {
    const sql = `SELECT status FROM complaints WHERE id = ? AND user_id = ?`;
    const [complaints] = await db.execute(sql, [complaintId, userId]);

    if (complaints.length === 0) {
        throw new AppError("Complaint not found", 404);
    }
    if (complaints[0].status !== "submitted") {
        throw new AppError("Complaint cannot be updated after review starts", 400);
    }

    const updateSql = `UPDATE complaints SET title = ?, description = ?, category = ?, latitude = ?, longitude = ?, address = ?, image_url = ? WHERE id = ? AND user_id = ?`;
    await db.execute(updateSql,
        [
            data.title,
            data.description,
            data.category,
            data.latitude ?? null,
            data.longitude ?? null,
            data.address ?? null,
            data.image_url ?? null,
            complaintId,
            userId
        ]
    );

    return {
        success: true,
        message: "Complaint updated successfully"
    };
};

exports.deleteComplaint = async (complaintId, userId) => {
    const sql = `SELECT status FROM complaints WHERE id = ? AND user_id = ?`;
    const [complaints] = await db.execute(sql, [complaintId, userId]);

    if (complaints.length === 0) {
        throw new AppError("Complaint not found", 404);
    }
    if (complaints[0].status !== "submitted") {
        throw new AppError("Complaint cannot be deleted after review starts", 400);
    }

    const deleteComplaintSql = `DELETE FROM complaints WHERE id = ? AND user_id = ?`;
    await db.execute(deleteComplaintSql, [complaintId, userId]);

    return {
        success: true,
        message: "Complaint deleted successfully"
    };
};


exports.trackComplaint = async (ticketNo, userId) => {
    const sql = `SELECT ticket_no, title, category, status, admin_remark, created_at, updated_at, resolved_at FROM complaints WHERE ticket_no = ? AND user_id = ?`;
    const [rows] = await db.execute(sql, [ticketNo, userId]);
    if (rows.length === 0) {
        throw new AppError("Complaint not found", 404);
    }

    return {
        success: true,
        complaint: rows[0]
    };
};

exports.getComplaintHistory = async (complaintId, userId) => {
    const sql = `SELECT id FROM complaints WHERE id = ? AND user_id = ?`;
    const [complaints] = await db.execute(sql, [complaintId, userId]);

    if (complaints.length === 0) {
        throw new AppError("Complaint not found", 404);
    }

    const sqlHistory = `SELECT status, remarks, created_at FROM complaint_status_history WHERE complaint_id = ? ORDER BY created_at ASC`;
    const [history] = await db.execute(sqlHistory, [complaintId]);
    return {
        success: true,
        history
    };
};