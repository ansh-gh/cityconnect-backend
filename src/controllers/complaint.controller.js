const complaintService = require("../services/complaint.service");

exports.createComplaint = async (req, res, next) => {
    try {
        const result = await complaintService.createComplaint(req.user.id, req.body);
        res.status(201).json(result);
    } catch (error) {
        next(error);
    }
};

exports.getMyComplaints = async (req, res, next) => {
    try {
        const result = await complaintService.getMyComplaints(req.user.id);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

//get single complaint
exports.getComplaint = async (req, res, next) => {
    try {
        const result = await complaintService.getComplaint(req.params.id, req.user.id);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

exports.updateComplaint = async (req, res, next) => {
    try {
        const result = await complaintService.updateComplaint(req.params.id, req.user.id, req.body);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

exports.deleteComplaint = async (req, res, next) => {
    try {
        const result = await complaintService.deleteComplaint(req.params.id, req.user.id);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

exports.trackComplaint = async (req, res, next) => {
    try {
        const result = await complaintService.trackComplaint(req.params.ticketNo, req.user.id);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

exports.getComplaintHistory = async (req, res, next) => {
    try {
        const result = await complaintService.getComplaintHistory(req.params.id, req.user.id);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};


//Admin----------------------------------
// exports.getAllComplaints = async (req, res, next) => {
//     try {
//         const result = await complaintService.getAllComplaints();
//         res.status(200).json(result);
//     } catch (error) {
//         next(error);
//     }
// };

// exports.getComplaintById = async (req, res, next) => {
//     try {
//         const result = await complaintService.getComplaintById(req.params.id);
//         res.status(200).json(result);
//     } catch (error) {
//         next(error);
//     }
// };

// exports.updateComplaintStatus = async (req, res, next) => {
//     try {
//         const result = await complaintService.updateComplaintStatus(req.params.id, req.body);
//         res.status(200).json(result);
//     } catch (error) {
//         next(error);
//     }
// };