const pool = require('../config/db');
const { validationResult } = require('express-validator');

// ─── GET ALL EMPLOYEES ───────────────────────────────────────────
const getAllEmployees = async (req, res) => {
  try {
    const { search, sortBy, sortOrder, page = 1, limit = 5 } = req.query;

    let query = 'SELECT * FROM employees';
    const params = [];

    // Search by name
    if (search) {
      query += ' WHERE name LIKE ?';
      params.push(`%${search}%`);
    }

    // Sorting — whitelist prevents SQL injection
    const allowedSort = ['name', 'salary', 'created_date'];
    const allowedOrder = ['ASC', 'DESC'];
    if (sortBy && allowedSort.includes(sortBy)) {
      const order = allowedOrder.includes(sortOrder?.toUpperCase())
        ? sortOrder.toUpperCase()
        : 'ASC';
      query += ` ORDER BY ${sortBy} ${order}`;
    }

    // Pagination
    const offset = (parseInt(page) - 1) * parseInt(limit);
    query += ' LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const [rows] = await pool.query(query, params);

    // Get total count for pagination
    const countQuery = search
      ? 'SELECT COUNT(*) as total FROM employees WHERE name LIKE ?'
      : 'SELECT COUNT(*) as total FROM employees';
    const countParams = search ? [`%${search}%`] : [];
    const [countResult] = await pool.query(countQuery, countParams);

    res.status(200).json({
      success: true,
      data: rows,
      pagination: {
        total: countResult[0].total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(countResult[0].total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// ─── GET EMPLOYEE BY ID ──────────────────────────────────────────
const getEmployeeById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM employees WHERE employee_id = ?',
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    res.status(200).json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// ─── CREATE EMPLOYEE ─────────────────────────────────────────────
const createEmployee = async (req, res) => {
  // Check if validation middleware found any errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }

  try {
    const { name, email, department, salary } = req.body;

    const [result] = await pool.query(
      'INSERT INTO employees (name, email, department, salary) VALUES (?, ?, ?, ?)',
      [name, email, department, salary]
    );

    res.status(201).json({
      success: true,
      message: 'Employee created successfully',
      data: {
        employee_id: result.insertId,
        name,
        email,
        department,
        salary,
      },
    });
  } catch (error) {
    // MySQL error code for duplicate entry
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'Email already exists',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// ─── UPDATE EMPLOYEE ─────────────────────────────────────────────
const updateEmployee = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }

  try {
    const { name, email, department, salary } = req.body;

    const [result] = await pool.query(
      'UPDATE employees SET name=?, email=?, department=?, salary=? WHERE employee_id=?',
      [name, email, department, salary, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'Email already exists',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// ─── DELETE EMPLOYEE ─────────────────────────────────────────────
const deleteEmployee = async (req, res) => {
  try {
    const [result] = await pool.query(
      'DELETE FROM employees WHERE employee_id = ?',
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Employee deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};