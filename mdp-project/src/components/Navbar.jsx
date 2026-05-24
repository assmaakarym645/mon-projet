import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ConfirmModal from './ConfirmModal';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.left}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>🏛️</div>
            <div>
              <div style={styles.logoTitle}>Royaume du Maroc</div>
              <div style={styles.logoSub}>Ministère de l'Intérieur • Province de Safi</div>
              <div style={styles.logoSub2}>SSICTD</div>
            </div>
          </div>
        </div>
        <div style={styles.center}>
          <span style={styles.appName}>Gestion des Mots de Passe & Guides Utilisateurs</span>
        </div>
        <div style={styles.right}>
          {user && (
            <>
              <div style={styles.userBadge}>
                <span style={styles.userIcon}>👤</span>
                <span style={styles.userName}>{user.username}</span>
              </div>
              <button style={styles.logoutBtn} onClick={() => setShowLogout(true)}>
                Déconnexion
              </button>
            </>
          )}
        </div>
      </nav>

      <ConfirmModal
        open={showLogout}
        title="Déconnexion"
        message="Êtes-vous sûr de vouloir vous déconnecter ? Vous serez redirigé vers la page d'accueil."
        onConfirm={handleLogout}
        onCancel={() => setShowLogout(false)}
        confirmText="Oui, déconnectez-moi"
        icon="⚠️"
      />
    </>
  );
}

const styles = {
  nav: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '10px 24px', background: 'linear-gradient(135deg, #0a1628 0%, #0e2444 100%)',
    borderBottom: '2px solid #1a4a7a', boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
    position: 'sticky', top: 0, zIndex: 100, minHeight: 64,
  },
  left: { display: 'flex', alignItems: 'center', minWidth: 220 },
  logo: { display: 'flex', alignItems: 'center', gap: 10 },
  logoIcon: { fontSize: 28 },
  logoTitle: { color: '#fff', fontWeight: 700, fontSize: 11, lineHeight: 1.3 },
  logoSub: { color: '#7fb3e8', fontSize: 9.5, lineHeight: 1.3 },
  logoSub2: { color: '#3b9ede', fontSize: 9, fontWeight: 600 },
  center: { flex: 1, textAlign: 'center' },
  appName: {
    color: '#a8d4f5', fontWeight: 700, fontSize: 14,
    letterSpacing: '0.03em', textTransform: 'uppercase',
  },
  right: { display: 'flex', alignItems: 'center', gap: 12, minWidth: 200, justifyContent: 'flex-end' },
  userBadge: {
    display: 'flex', alignItems: 'center', gap: 6,
    background: 'rgba(59,158,222,0.15)', border: '1px solid #3b9ede',
    borderRadius: 20, padding: '4px 12px',
  },
  userIcon: { fontSize: 14 },
  userName: { color: '#a8d4f5', fontSize: 12, fontWeight: 600 },
  logoutBtn: {
    background: 'linear-gradient(135deg, #c0392b, #e74c3c)',
    color: '#fff', border: 'none', borderRadius: 6, padding: '6px 14px',
    fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'opacity .2s',
  },
};
