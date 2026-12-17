const express = require('express');
const db = require('../config/database');

const router = express.Router();

// Get all internships
router.get('/', (req, res) => {

    const sql = 'SELECT * FROM internships ORDER BY created_at DESC';

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: 'Unable to fetch internships'
            });
        }

        res.status(200).json(results);
    });
});

// Add a new internship
router.post('/', (req, res) => {

    const {
        title,
        company,
        category,
        required_skills,
        experience_level,
        description
    } = req.body;

    if (!title || !company) {
        return res.status(400).json({
            message: 'Title and company are required'
        });
    }

    const sql = `
        INSERT INTO internships
        (title, company, category, required_skills,
         experience_level, description)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            title,
            company,
            category,
            required_skills,
            experience_level,
            description
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: 'Unable to add internship'
                });
            }

            res.status(201).json({
                message: 'Internship added successfully!',
                internship_id: result.insertId
            });
        }
    );
});

module.exports = router;