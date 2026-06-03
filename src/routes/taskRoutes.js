const express = require("express");

const router = express.Router();

const taskController =
    require("../controllers/taskController");

const {
    taskValidation
} = require("../validations/taskValidation");

const validationMiddleware =
    require("../middlewares/validationMiddleware");

// GET ALL
router.get(
    "/",
    taskController.getTasks
);

// GET ONE
router.get(
    "/:id",
    taskController.getTaskById
);

// CREATE
router.post(
    "/",
    taskValidation,
    validationMiddleware,
    taskController.createTask
);

// UPDATE
router.put(
    "/:id",
    taskValidation,
    validationMiddleware,
    taskController.updateTask
);

// DELETE
router.delete(
    "/:id",
    taskController.deleteTask
);

module.exports = router;