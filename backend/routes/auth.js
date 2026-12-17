const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../config/database');

const router = express.Router();

// Student Registration API
router.post('/register', async (req, res) => {

    const { name, email, password } = req.body;

    // Check whether all fields are entered
    if (!name || !email || !password) {
        return res.status(400).json({
            message: 'Please fill all fields'
        });
    }

    try {
        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save student details in MySQL
        const sql = `
            INSERT INTO users (name, email, password_hash)
            VALUES (?, ?, ?)
        `;

        db.query(sql, [name, email, hashedPassword], (err, result) => {

            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({
                        message: 'Email already registered'
                    });
                }

                return res.status(500).json({
                    message: 'Registration failed'
                });
            }

            res.status(201).json({
                message: 'Student registered successfully!',
                user_id: result.insertId
            });
        });

    } catch (error) {
        res.status(500).json({
            message: 'Something went wrong'
        });
    }
});
// Student Login API
router.post('/login', async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: 'Please enter email and password'
        });
    }

    try {
        // Find student using email
        const sql = 'SELECT * FROM users WHERE email = ?';

        db.query(sql, [email], async (err, results) => {

            if (err) {
                return res.status(500).json({
                    message: 'Database error'
                });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    message: 'Invalid email or password'
                });
            }

            const user = results[0];

            // Compare entered password with saved password hash
            const isMatch = await bcrypt.compare(
                password,
                user.password_hash
            );

            if (!isMatch) {
                return res.status(401).json({
                    message: 'Invalid email or password'
                });
            }

            res.status(200).json({
                message: 'Login successful!',
                user: {
                    user_id: user.user_id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });
        });

    } catch (error) {
        res.status(500).json({
            message: 'Something went wrong'
        });
    }
});
module.exports = router;