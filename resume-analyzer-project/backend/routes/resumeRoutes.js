
const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });
const controller = require('../controllers/resumeController');

router.post('/upload', upload.single('resume'), controller.uploadResume);
router.get('/', controller.getAllResumes);
router.get('/:id', controller.getResumeById);

module.exports = router;
