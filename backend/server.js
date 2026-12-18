const db = require('./config/database');
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const internshipRoutes = require('./routes/internships');
const applicationRoutes = require('./routes/applications');
const skillsRoutes = require('./routes/skills');
const seatingRoutes = require('./routes/seating');

const app = express();

app.use(express.json());
app.use(cors());
app.use('/api/auth', authRoutes);
app.use('/api/internships', internshipRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/skills', skillsRoutes);
app.use('/api/seating', seatingRoutes);
app.get('/', (req, res) => {
    res.send('Welcome to Student Hub Backend!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Student Hub server running on port ${PORT}`);
});

