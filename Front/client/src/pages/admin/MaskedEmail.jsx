import { useState } from 'react';
import { apiFetch } from '../../api/client';

// Shows the masked email. "Reveal" asks the server for the full address; the server writes the
// request to the audit log before answering. The full address lives only in this component's
// state (never in the URL or storage), and print / export views always show the masked form.
export default function MaskedEmail({ studentId, masked }) {
  const [full, setFull] = useState(null);
  const [state, setState] = useState('idle'); // idle | loading | error

  const reveal = async () => {
    if (!window.confirm('Reveal this student\'s full email? This is recorded in the audit log with your name and the time.')) return;
    setState('loading');
    try {
      const res = await apiFetch(`/admin/students/${encodeURIComponent(studentId)}/reveal-email`, { method: 'POST' });
      if (!res.ok) throw new Error(String(res.status));
      setFull((await res.json()).email);
      setState('idle');
    } catch {
      setState('error');
    }
  };

  return (
    <span className="adm-email">
      {full ? (
        <>
          <strong className="adm-email-full">{full}</strong>
          <strong className="adm-email-print">{masked}</strong>
          <button type="button" className="adm-link-btn" onClick={() => setFull(null)}>Hide</button>
        </>
      ) : (
        <>
          <strong>{masked || '—'}</strong>
          {studentId && (
            <button type="button" className="adm-link-btn" onClick={reveal} disabled={state === 'loading'}
              title="Shows the full email. Each reveal is logged.">
              <i className="bi bi-eye"></i> {state === 'loading' ? 'Revealing…' : 'Reveal'}
            </button>
          )}
          {state === 'error' && <small className="text-danger ms-1">Couldn&apos;t reveal</small>}
        </>
      )}
    </span>
  );
}
