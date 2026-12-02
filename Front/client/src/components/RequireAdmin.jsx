import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { isDemoSwitchOn, setDemoSwitch } from '../api/client';

// While an admin page is open, the browser sends no Referer header at all, so a student ID in the
// URL can't leak to another site through a clicked link. (The server also sends
// Referrer-Policy: no-referrer on admin API responses, and vercel.json on /admin pages.)
function useNoReferrer() {
  useEffect(() => {
    let meta = document.querySelector('meta[name="referrer"]');
    const previous = meta?.getAttribute('content') ?? null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'referrer');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', 'no-referrer');
    return () => {
      if (previous === null) meta.remove(); else meta.setAttribute('content', previous);
    };
  }, []);
}

// Client-side guard for the admin area. The real access check is on the server (routes.js).
export default function RequireAdmin() {
  const { authenticated, checked, isStaff, isDemoAccount } = useAuth();
  const [demoSwitch, setDemo] = useState(isDemoSwitchOn);
  useNoReferrer();

  if (!checked) {
    return <div className="container py-5 text-center">Checking session&hellip;</div>;
  }
  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }
  if (!isStaff) {
    return <Navigate to="/dashboard" replace />;
  }

  const demo = isDemoAccount || demoSwitch;
  const toggle = () => {
    setDemoSwitch(!demoSwitch);
    setDemo(!demoSwitch);
    // Reload so every panel refetches with (or without) fictional data; no real data stays on screen.
    window.location.reload();
  };

  return (
    <>
      <div className={`adm-demo-bar ${demo ? 'is-on' : ''}`} role="status">
        {demo ? (
          <span><i className="bi bi-easel2-fill"></i> <strong>Demo mode</strong> · every student shown is fictional. No real student data is on this screen.</span>
        ) : (
          <span><i className="bi bi-shield-lock"></i> Real student data · emails are masked</span>
        )}
        {!isDemoAccount && (
          <button type="button" className="adm-demo-toggle" onClick={toggle} aria-pressed={demo}>
            {demo ? 'Leave demo mode' : 'Switch to demo mode'}
          </button>
        )}
      </div>
      <Outlet />
    </>
  );
}
