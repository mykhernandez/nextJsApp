'use client';
import React, { useEffect, useState } from 'react';

export default function CSRFChecker() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Call your CAP endpoint via the proxy
    fetch('/backendapi/rest/getCSRF')
      .then(async (res) => {
        const text = await res.text();
        try {
          const data = JSON.parse(text);
          setMessage(data.message || text);
        } catch {
          setMessage(text);
        }
      })
      .catch((err) => {
        console.error('Error calling CAP service:', err);
        setMessage('Failed to connect to CAP service');
      });
  }, []);

  return (
    <div>
      <h2>CSRF Checker</h2>
      <p>{message}</p>
    </div>
  );
}