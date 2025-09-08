
const pool = require('../db');
const { analyzePDFBuffer } = require('../services/analysisService');

// Upload handler
async function uploadResume(req, res) {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const analysis = await analyzePDFBuffer(req.file.buffer);

    // Save to DB (JSONB fields)
    const insertQuery = `
      INSERT INTO resumes (file_name, name, email, phone, summary, work_experience, education,
          technical_skills, soft_skills, projects, certifications, resume_rating, improvement_areas, upskill_suggestions)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
      RETURNING *`;

    const values = [
      req.file.originalname,
      analysis.name,
      analysis.email,
      analysis.phone,
      analysis.summary,
      JSON.stringify(analysis.work_experience || []),
      JSON.stringify(analysis.education || []),
      JSON.stringify(analysis.technical_skills || []),
      JSON.stringify(analysis.soft_skills || []),
      JSON.stringify(analysis.projects || []),
      JSON.stringify(analysis.certifications || []),
      analysis.resume_rating || null,
      analysis.improvement_areas || null,
      JSON.stringify(analysis.upskill_suggestions || [])
    ];

    const result = await pool.query(insertQuery, values);
    res.json({ analysis: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error', details: err.message });
  }
}

async function getAllResumes(req, res) {
  try {
    const q = 'SELECT id, file_name, name, email, uploaded_at, resume_rating FROM resumes ORDER BY uploaded_at DESC';
    const result = await pool.query(q);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function getResumeById(req, res) {
  try {
    const id = req.params.id;
    const q = 'SELECT * FROM resumes WHERE id = $1';
    const result = await pool.query(q, [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports = { uploadResume, getAllResumes, getResumeById };
