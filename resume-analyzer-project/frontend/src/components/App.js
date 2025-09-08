
import React, { useState } from 'react';
import ResumeUploader from './ResumeUploader';
import PastResumesTable from './PastResumesTable';

export default function App() {
  const [tab, setTab] = useState('upload');
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h1>Resume Analyzer</h1>
      <div style={{ marginBottom: '16px' }}>
        <button onClick={() => setTab('upload')}>Live Analysis</button>
        <button onClick={() => setTab('history')}>History</button>
      </div>
      {tab === 'upload' ? <ResumeUploader /> : <PastResumesTable />}
    </div>
  );
}
