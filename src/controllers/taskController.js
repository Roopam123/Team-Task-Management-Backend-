const taskService = require("../services/taskService");

const {
    successResponse,
    errorResponse
} = require("../utils/apiResponse");

// GET ALL
exports.getTasks = async (req, res, next) => {
    try {
        const {
            page,
            limit,
            status,
            priority,
            search
        } = req.query;
        const data =
            await taskService.getTasks({
                page: Number(page) || 1,
                limit: Number(limit) || 10,
                status,
                priority,
                search
            });
        return successResponse(res, "Tasks fetched successfully", data
        );
    } catch (error) {
        next(error);
    }
};

// GET BY ID
exports.getTaskById = async (req, res, next
) => {
    try {
        const task =
            await taskService.getTaskById(
                req.params.id
            );
        if (!task) {
            return errorResponse(
                res,
                "Task not found",
                404
            );
        }

        return successResponse(
            res,
            "Task fetched successfully",
            task
        );

    } catch (error) {
        next(error);
    }
};

// CREATE
exports.createTask = async (
    req,
    res,
    next
) => {

    try {

        const task =
            await taskService.createTask(
                req.body
            );

        return successResponse(
            res,
            "Task created successfully",
            task,
            201
        );

    } catch (error) {
        next(error);
    }
};

// UPDATE
exports.updateTask = async (
    req,
    res,
    next
) => {

    try {

        const task =
            await taskService.updateTask(
                req.params.id,
                req.body
            );

        if (!task) {
            return errorResponse(
                res,
                "Task not found",
                404
            );
        }

        return successResponse(
            res,
            "Task updated successfully",
            task
        );

    } catch (error) {
        next(error);
    }
};

// DELETE
exports.deleteTask = async (
    req,
    res,
    next
) => {

    try {

        const task =
            await taskService.deleteTask(
                req.params.id
            );

        if (!task) {
            return errorResponse(
                res,
                "Task not found",
                404
            );
        }

        return successResponse(
            res,
            "Task deleted successfully"
        );

    } catch (error) {
        next(error);
    }
};