
const pdf = require('pdf-parse');

/**
 * Mock function to simulate LLM analysis. Replace with real Gemini integration.
 * Returns structured JSON according to the assignment spec.
 */
function mockLLMAnalysis(resumeText) {
  // Very naive extraction (for demo purposes only)
  const nameMatch = resumeText.match(/Name[:\-]\s*(.+)/i);
  const emailMatch = resumeText.match(/[\w.-]+@[\w.-]+/);
  const phoneMatch = resumeText.match(/\+?\d[\d\s-]{7,}\d/);
  const skillsMatch = resumeText.match(/Skills[:\-]([\s\S]+)/i);

  const name = nameMatch ? nameMatch[1].trim() : null;
  const email = emailMatch ? emailMatch[0] : null;
  const phone = phoneMatch ? phoneMatch[0].trim() : null;
  const technical_skills = skillsMatch ? skillsMatch[1].split(/[;,\n]/).map(s=>s.trim()).filter(Boolean) : [];

  return {
    name,
    email,
    phone,
    linkedin_url: null,
    portfolio_url: null,
    summary: null,
    work_experience: [],
    education: [],
    technical_skills,
    soft_skills: [],
    resume_rating: Math.floor(Math.random()*6) + 5, // 5-10 mock
    improvement_areas: "Use clearer bullet points, quantify achievements.",
    upskill_suggestions: ["Data Structures", "System Design", "Tailwind CSS"]
  };
}

async function analyzePDFBuffer(buffer) {
  const data = await pdf(buffer);
  const text = data.text || '';
  const analysis = mockLLMAnalysis(text);
  // attach raw text for debugging/storing (optional)
  analysis.raw_text = text.slice(0, 5000);
  return analysis;
}

module.exports = { analyzePDFBuffer };
