
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ResumeDetails from './ResumeDetails';

export default function PastResumesTable() {
  const [rows, setRows] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchRows();
  }, []);

  async function fetchRows() {
    try {
      const res = await axios.get('http://localhost:5000/api/resumes');
      setRows(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function openDetails(id) {
    try {
      const res = await axios.get(`http://localhost:5000/api/resumes/${id}`);
      setSelected(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      <h2>History</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr><th>ID</th><th>File</th><th>Name</th><th>Email</th><th>Uploaded At</th><th>Rating</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {rows.map(r=> (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.file_name}</td>
              <td>{r.name}</td>
              <td>{r.email}</td>
              <td>{new Date(r.uploaded_at).toLocaleString()}</td>
              <td>{r.resume_rating}</td>
              <td><button onClick={() => openDetails(r.id)}>Details</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div style={{ marginTop: '12px' }}>
          <h3>Details (ID: {selected.id})</h3>
          <ResumeDetails data={selected} />
          <button onClick={() => setSelected(null)}>Close</button>
        </div>
      )}
    </div>
  );
}
