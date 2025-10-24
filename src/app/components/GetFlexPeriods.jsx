'use client';
import React, { useState } from 'react';

export default function GetFlexPeriods() {
  const [employeeNumber, setEmployeeNumber] = useState('20010001');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch('/backendapi/rest/getMyFlexTimePeriods', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ employeeNumber }),
      });

      if (!response.ok) throw new Error('Failed to fetch data');

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setResult({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h2>Get Flex Time Periods</h2>

      <input
        type="text"
        value={employeeNumber}
        onChange={(e) => setEmployeeNumber(e.target.value)}
        placeholder="Enter Employee Number"
        style={{ marginRight: '8px' }}
      />
      <button onClick={handleFetch} disabled={loading}>
        {loading ? 'Loading...' : 'Fetch'}
      </button>

      {result && (
        <pre
          style={{
            marginTop: '1rem',
            background: '#f6f6f6',
            padding: '1rem',
            borderRadius: '8px',
          }}
        >
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}