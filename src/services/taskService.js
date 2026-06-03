const pool = require("../config/db");

// Get All Tasks
const getTasks = async ({
    page = 1,
    limit = 10,
    status,
    priority,
    search
}) => {

    const offset = (page - 1) * limit;

    let query = `
    SELECT *
    FROM tasks
    WHERE 1=1
  `;

    let countQuery = `
    SELECT COUNT(*)
    FROM tasks
    WHERE 1=1
  `;

    const values = [];
    let index = 1;

    if (status) {
        query += ` AND status = $${index}`;
        countQuery += ` AND status = $${index}`;
        values.push(status);
        index++;
    }

    if (priority) {
        query += ` AND priority = $${index}`;
        countQuery += ` AND priority = $${index}`;
        values.push(priority);
        index++;
    }

    if (search) {
        query += ` AND LOWER(title) LIKE LOWER($${index})`;
        countQuery += ` AND LOWER(title) LIKE LOWER($${index})`;
        values.push(`%${search}%`);
        index++;
    }

    query += `
    ORDER BY created_at DESC
    LIMIT $${index}
    OFFSET $${index + 1}
  `;

    const queryValues = [
        ...values,
        limit,
        offset
    ];

    const tasksResult = await pool.query(
        query,
        queryValues
    );

    const countResult = await pool.query(
        countQuery,
        values
    );

    return {
        tasks: tasksResult.rows,
        total: Number(countResult.rows[0].count)
    };
};

// Get Single Task
const getTaskById = async (id) => {
    const result = await pool.query(
        `SELECT * FROM tasks WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};

// Create Task
const createTask = async ({
    title,
    description,
    status,
    priority,
    due_date
}) => {

    const result = await pool.query(
        `
    INSERT INTO tasks
    (
      title,
      description,
      status,
      priority,
      due_date
    )
    VALUES ($1,$2,$3,$4,$5)
    RETURNING *
    `,
        [
            title,
            description,
            status,
            priority,
            due_date
        ]
    );

    return result.rows[0];
};

// Update Task
const updateTask = async (
    id,
    {
        title,
        description,
        status,
        priority,
        due_date
    }
) => {

    const result = await pool.query(
        `
    UPDATE tasks
    SET
      title=$1,
      description=$2,
      status=$3,
      priority=$4,
      due_date=$5,
      updated_at=CURRENT_TIMESTAMP
    WHERE id=$6
    RETURNING *
    `,
        [
            title,
            description,
            status,
            priority,
            due_date,
            id
        ]
    );

    return result.rows[0];
};

// Delete Task
const deleteTask = async (id) => {

    const result = await pool.query(
        `
    DELETE FROM tasks
    WHERE id=$1
    RETURNING *
    `,
        [id]
    );

    return result.rows[0];
};

module.exports = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};