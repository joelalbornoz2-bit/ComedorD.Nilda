import { Navigate, Outlet } from 'react-router-dom';
import { useComanda } from './useComanda.js';

/** Mobile-first app shell: caps width like a real phone web app, requires a logged-in mozo. */
export function ComandaLayout() {
  const { mozo } = useComanda();
  if (!mozo) return <Navigate to="/comanda" replace />;
  return (
    <div style={{ minHeight: '100vh', background: 'var(--ink-900)', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 460, minHeight: '100vh', background: 'var(--bg-app)', position: 'relative', boxShadow: '0 0 60px rgba(0,0,0,0.25)' }}>
        <Outlet />
      </div>
    </div>
  );
}
