
import React, { useState } from 'react';
import axios from 'axios';
import ResumeDetails from './ResumeDetails';

export default function ResumeUploader() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const upload = async () => {
    if (!file) return alert('Please choose a PDF file');
    const fd = new FormData();
    fd.append('resume', file);
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post('http://localhost:5000/api/resumes/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setResult(res.data.analysis);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Upload Resume (PDF)</h2>
      <input type="file" accept="application/pdf" onChange={e => setFile(e.target.files[0])} />
      <button onClick={upload} disabled={loading}>{loading ? 'Uploading...' : 'Upload & Analyze'}</button>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {result && <ResumeDetails data={result} />}
    </div>
  );
}
