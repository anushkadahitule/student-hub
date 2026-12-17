const express = require('express');
const db = require('../config/database');

const router = express.Router();

// Save exam seating records
router.post('/', (req, res) => {

    const { exam_name, students } = req.body;

    if (!exam_name || !Array.isArray(students) || students.length === 0) {
        return res.status(400).json({
            message: 'Exam name and student seating details are required'
        });
    }

    const values = students.map(student => [
        student.roll_number,
        student.classroom,
        exam_name
    ]);

    const sql = `
        INSERT INTO seating_records
        (student_roll_number, classroom, exam_name)
        VALUES ?
    `;

    db.query(sql, [values], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: 'Unable to save seating records'
            });
        }

        res.status(201).json({
            message: 'Seating arrangement saved successfully!',
            records_saved: result.affectedRows
        });
    });
});

// View all seating records
router.get('/', (req, res) => {

    const sql = `
        SELECT * FROM seating_records
        ORDER BY created_at DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: 'Unable to fetch seating records'
            });
        }

        res.status(200).json(results);
    });
});

module.exports = router;