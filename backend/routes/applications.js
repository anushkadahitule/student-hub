
const express = require('express');
const router = express.Router();
const db = require('../config/database');

// ==========================================
// 1. SUBMIT APPLICATION
// ==========================================

router.post('/', (req, res) => {

    const {
        name,
        email,
        internship,
        college,
        skills,
        message
    } = req.body;

    if (!name || !email || !internship || !college || !skills || !message) {
        return res.status(400).json({
            message: 'Please fill in all fields.'
        });
    }

    const sql = `
        INSERT INTO applications
        (name, email, internship_applied_for, college, skills, message)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, email, internship, college, skills, message],
        (err, result) => {

            if (err) {
                console.error('Application error:', err);

                return res.status(500).json({
                    message: 'Unable to submit application.'
                });
            }

            res.status(201).json({
                message: 'Application submitted successfully!',
                application_id: result.insertId
            });

        }
    );

});


// ==========================================
// 2. DISPLAY ALL APPLICATIONS
// ==========================================

router.get('/', (req, res) => {

    const sql = `
        SELECT
            application_id,
            name,
            email,
            internship_applied_for AS internship,
            college,
            skills,
            message,
            status,
            application_date
        FROM applications
        ORDER BY application_id DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error('Fetch error:', err);

            return res.status(500).json({
                message: 'Unable to fetch applications.'
            });
        }

        res.json(results);

    });

});


// ==========================================
// 3. DELETE AN APPLICATION
// ==========================================

router.delete('/:id', (req, res) => {

    const applicationId = req.params.id;

    const sql = `
        DELETE FROM applications
        WHERE application_id = ?
    `;

    db.query(sql, [applicationId], (err, result) => {

        if (err) {
            console.error('Delete error:', err);

            return res.status(500).json({
                message: 'Unable to delete application.'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Application not found.'
            });
        }

        res.json({
            message: 'Application deleted successfully!'
        });

    });

});

module.exports = router;
