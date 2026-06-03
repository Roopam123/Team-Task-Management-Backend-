const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const taskRoutes =
    require("./routes/taskRoutes");

const errorMiddleware =
    require("./middlewares/errorMiddleware");

const app = express();

app.use(cors());

app.use(helmet());

app.use(express.json());

// Health Check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "API Running"
    });
});

// Routes
app.use(
    "/api/tasks",
    taskRoutes
);

// Error Handler
app.use(errorMiddleware);

module.exports = app;