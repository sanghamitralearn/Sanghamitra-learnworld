export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

// Admin "Demo mode" switch (fictional students only). Kept per browser tab, so closing the tab
// always returns to normal. Demo *accounts* don't rely on this: the server forces demo data for them.
const DEMO_KEY = 'adm-demo-mode';
export const isDemoSwitchOn = () => {
  try { return sessionStorage.getItem(DEMO_KEY) === '1'; } catch { return false; }
};
export const setDemoSwitch = (on) => {
  try {
    if (on) sessionStorage.setItem(DEMO_KEY, '1'); else sessionStorage.removeItem(DEMO_KEY);
  } catch { /* storage blocked */ }
};

export async function apiFetch(path, options = {}) {
  const demo = path.startsWith('/admin') && isDemoSwitchOn();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: 'include',
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(demo ? { 'X-Demo-Mode': '1' } : {}),
      ...options.headers
    }
  });
  return response;
}
