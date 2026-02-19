const express = require('express');
const multer = require('multer');
const path = require('path');
const Member = require('../models/member.js');

const router = express.Router();


const fs = require('fs');

// Ensure resume folder exists
const resumeDir = path.join(__dirname, '../uploads/resume');
if (!fs.existsSync(resumeDir)) {
  fs.mkdirSync(resumeDir, { recursive: true });
}


// File upload config
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/resume'),
    filename: (req, file, cb) =>
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

// POST: /api/join
router.post('/', upload.single('resume'), async (req, res) => {
    try {
        const { name, contact, email, education } = req.body;
        const resumePath = req.file ? req.file.path : '';

        const newMember = new Member({ name, contact, email, education, resumePath });
        await newMember.save();

        res.status(201).json({ message: 'Application submitted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

// GET all join us submissions
router.get('/', async (req, res) => {
    try {
        const submissions = await Member.find().sort({ createdAt: -1 });
      res.status(200).json(submissions);
    } catch (error) {
      res.status(500).json({ error: 'Server Error' });
    }
  });

module.exports = router;
