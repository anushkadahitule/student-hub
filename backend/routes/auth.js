
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

const router = express.Router();

// Student Registration
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: 'Please fill all fields'
        });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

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

// Student Login
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: 'Please enter email and password'
        });
    }

    db.query(
        'SELECT * FROM users WHERE email = ?',
        [email],
        async (err, results) => {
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

            try {
                const user = results[0];

                const isMatch = await bcrypt.compare(
                    password,
                    user.password_hash
                );

                if (!isMatch) {
                    return res.status(401).json({
                        message: 'Invalid email or password'
                    });
                }

                const token = jwt.sign(
                    {
                        user_id: user.user_id,
                        role: user.role
                    },
                    process.env.JWT_SECRET,
                    { expiresIn: '2h' }
                );

                res.json({
                    message: 'Login successful!',
                    token,
                    user: {
                        user_id: user.user_id,
                        name: user.name,
                        email: user.email,
                        role: user.role
                    }
                });

            } catch (error) {
                res.status(500).json({
                    message: 'Login failed'
                });
            }
        }
    );
});

module.exports = router;
