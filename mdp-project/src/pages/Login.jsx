import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ErrorModal } from '../components/ConfirmModal';

export default function Login() {

  const { login } = useAuth();

  const navigate = useNavigate();

  const [username, setUsername] =
    useState('');

  const [password, setPassword] =
    useState('');

  const [showPwd, setShowPwd] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState('');

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!username || !password) {

      setError(
        "Veuillez remplir tous les champs."
      );

      return;
    }

    setLoading(true);

    const result = await login(
      username,
      password
    );

    setLoading(false);

    if (result.success) {

      navigate('/home');

    } else {

      setError(result.message);
    }
  };

  return (
    <div style={page}>

      <div style={bgGlow} />

      {/* TOP BAR */}
      <div style={topBar}>

        <div style={logoRow}>

          <span style={{ fontSize: 26 }}>
            🏛️
          </span>

          <div>

            <div style={logoTitle}>
              Royaume du Maroc • Ministère de l'Intérieur
            </div>

            <div style={logoSub}>
              Province de Safi • SSICTD
            </div>

          </div>

        </div>

        <div style={emblem}>
          🏅
        </div>

      </div>

      {/* CARD */}
      <div style={card}>

        <div style={cardTop}>

          <div style={lockIcon}>
            🔐
          </div>

          <h1 style={cardTitle}>
            Connexion
          </h1>

          <p style={cardSub}>
            Accès sécurisé — Administrateurs uniquement
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          style={form}
        >

          {/* USERNAME */}
          <div style={fieldGroup}>

            <label style={lbl}>
              Nom d'utilisateur
            </label>

            <div style={inputWrap}>

              <span style={inputIcon}>
                👤
              </span>

              <input
                style={inp}
                type="text"
                placeholder="Entrez votre nom d'utilisateur"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
                autoFocus
              />

            </div>

          </div>

          {/* PASSWORD */}
          <div style={fieldGroup}>

            <label style={lbl}>
              Mot de passe
            </label>

            <div style={inputWrap}>

              <span style={inputIcon}>
                🔒
              </span>

              <input
                style={inp}
                type={
                  showPwd
                    ? 'text'
                    : 'password'
                }
                placeholder="Entrez votre mot de passe"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />

              <button
                type="button"
                style={eyeBtn}
                onClick={() =>
                  setShowPwd(!showPwd)
                }
              >
                {showPwd ? '🙈' : '👁️'}
              </button>

            </div>

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            style={submitBtn}
            disabled={loading}
          >

            {loading ? (

              <span>
                ⏳ Connexion en cours...
              </span>

            ) : (

              <span>
                Se connecter →
              </span>

            )}

          </button>

        </form>

        {/* DEMO */}
        <div style={hint}>

          <span
            style={{
              color: '#94a3b8',
              fontSize: 11
            }}
          >
            💡 Démo : admin / admin123
          </span>

        </div>

      </div>

      {/* ERROR MODAL */}
      <ErrorModal
        open={!!error}
        message={error}
        onClose={() => setError('')}
      />

      <style>{`
        @keyframes fadeSlide {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

    </div>
  );
}

const page = {
  minHeight: '100vh',
  background:
    'linear-gradient(160deg, #050d1a 0%, #0a1628 100%)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
  padding: 20,
};

const bgGlow = {
  position: 'absolute',
  top: '30%',
  left: '50%',
  transform: 'translate(-50%,-50%)',
  width: 500,
  height: 500,
  borderRadius: '50%',
  background:
    'radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)',
  pointerEvents: 'none',
};

const topBar = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '16px 28px',
};

const logoRow = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
};

const logoTitle = {
  color: '#a8d4f5',
  fontSize: 11,
  fontWeight: 600,
};

const logoSub = {
  color: '#64748b',
  fontSize: 10,
};

const emblem = {
  fontSize: 28,
};

const card = {
  background: 'rgba(15,23,42,0.85)',
  border:
    '1.5px solid rgba(59,130,246,0.2)',
  borderRadius: 20,
  padding: '40px 44px',
  width: '100%',
  maxWidth: 420,
  backdropFilter: 'blur(20px)',
  boxShadow:
    '0 24px 60px rgba(0,0,0,0.4)',
  animation: 'fadeSlide .5s ease',
};

const cardTop = {
  textAlign: 'center',
  marginBottom: 28,
};

const lockIcon = {
  fontSize: 44,
  marginBottom: 12,
};

const cardTitle = {
  color: '#e2e8f0',
  fontSize: 24,
  fontWeight: 800,
  margin: '0 0 6px',
  letterSpacing: '-0.02em',
};

const cardSub = {
  color: '#64748b',
  fontSize: 12,
};

const form = {
  display: 'flex',
  flexDirection: 'column',
  gap: 18,
};

const fieldGroup = {
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
};

const lbl = {
  color: '#94a3b8',
  fontSize: 11,
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
};

const inputWrap = {
  display: 'flex',
  alignItems: 'center',
  background:
    'rgba(255,255,255,0.05)',
  border:
    '1.5px solid rgba(255,255,255,0.1)',
  borderRadius: 10,
  overflow: 'hidden',
};

const inputIcon = {
  padding: '0 12px',
  fontSize: 16,
  opacity: 0.7,
};

const inp = {
  flex: 1,
  background: 'transparent',
  border: 'none',
  outline: 'none',
  color: '#e2e8f0',
  padding: '12px 10px 12px 0',
  fontSize: 14,
};

const eyeBtn = {
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: '0 12px',
  fontSize: 16,
};

const submitBtn = {
  background:
    'linear-gradient(135deg, #2563eb, #1d4ed8)',
  color: '#fff',
  border: 'none',
  borderRadius: 10,
  padding: '13px',
  fontSize: 15,
  fontWeight: 700,
  cursor: 'pointer',
  marginTop: 4,
  boxShadow:
    '0 6px 20px rgba(37,99,235,0.35)',
};

const hint = {
  textAlign: 'center',
  marginTop: 18,
};