const express = require('express');
const db = require('../config/database');

const router = express.Router();

// Add a student skill
router.post('/', (req, res) => {

    const { user_id, skill_name } = req.body;

    if (!user_id || !skill_name) {
        return res.status(400).json({
            message: 'User ID and skill name are required'
        });
    }

    const sql = `
        INSERT INTO student_skills (user_id, skill_name)
        VALUES (?, ?)
    `;

    db.query(sql, [user_id, skill_name], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: 'Unable to add skill. Check the user ID.'
            });
        }

        res.status(201).json({
            message: 'Skill added successfully!',
            skill_id: result.insertId
        });
    });
});

// View skills of a student
router.get('/:user_id', (req, res) => {

    const user_id = req.params.user_id;

    const sql = `
        SELECT skill_id, skill_name
        FROM student_skills
        WHERE user_id = ?
    `;

    db.query(sql, [user_id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: 'Unable to fetch skills'
            });
        }

        res.status(200).json(results);
    });
});
// Delete a student skill
router.delete('/:skill_id', (req, res) => {

    const skillId = req.params.skill_id;

    const sql = `
        DELETE FROM student_skills
        WHERE skill_id = ?
    `;

    db.query(sql, [skillId], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: 'Unable to delete skill.'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Skill not found.'
            });
        }

        res.json({
            message: 'Skill deleted successfully!'
        });

    });

});
module.exports = router;