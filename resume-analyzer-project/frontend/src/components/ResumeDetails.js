
import React from 'react';

export default function ResumeDetails({ data }) {
  if (!data) return null;
  const parsed = data.analysis ? data.analysis : data; // handle backend returning analysis inside analysis field
  return (
    <div style={{ marginTop: '20px', border: '1px solid #ddd', padding: '12px' }}>
      <h3>Analysis Result</h3>
      <p><strong>Name:</strong> {parsed.name}</p>
      <p><strong>Email:</strong> {parsed.email}</p>
      <p><strong>Phone:</strong> {parsed.phone}</p>
      <p><strong>Rating:</strong> {parsed.resume_rating}</p>
      <p><strong>Improvement Areas:</strong> {parsed.improvement_areas}</p>
      <p><strong>Top Skills:</strong> {(parsed.technical_skills || []).join(', ')}</p>
      <details style={{ marginTop: '8px' }}>
        <summary>Raw Text (truncated)</summary>
        <pre style={{ maxHeight: '200px', overflow: 'auto' }}>{parsed.raw_text ? parsed.raw_text : 'N/A'}</pre>
      </details>
    </div>
  );
}
