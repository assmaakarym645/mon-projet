import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Accueil() {
  const navigate = useNavigate();
  return (
    <div style={page}>
      {/* Animated background */}
      <div style={bgOverlay} />
      <div style={particles}>
        {[...Array(20)].map((_, i) => (
          <div key={i} style={{
            ...particle,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
          }} />
        ))}
      </div>

      {/* Logo / header */}
      <div style={topBar}>
        <div style={logoArea}>
          <span style={logoEmoji}>🏛️</span>
          <div>
            <div style={logoText}>Royaume du Maroc • Ministère de l'Intérieur</div>
            <div style={logoSub}>Province de Safi — SSICTD</div>
          </div>
        </div>
<div style={{ display: 'flex', gap: 10 }}>

  <button
    style={loginNavBtn}
    onClick={() => navigate('/register')}
  >
    Register
  </button>

  <button
    style={loginNavBtn}
    onClick={() => navigate('/login')}
  >
    Connexion
  </button>

</div>      </div>

      {/* Hero */}
      <div style={hero}>
        <div style={badge}>Province de Safi</div>
        <h1 style={heroTitle}>
          Gestion des Mots de Passe<br />
          <span style={heroAccent}>& Guides Utilisateurs</span>
        </h1>
        <p style={heroSub}>
          Plateforme sécurisée pour la gestion centralisée des accès aux systèmes
          d'information, serveurs et infrastructures réseaux de la province.
        </p>
        <button style={ctaBtn} onClick={() => navigate('/login')}>
          Accéder au Système →
        </button>
      </div>

      {/* Feature cards */}
      <div style={features}>
        {[
          { icon: '🖥️', title: "Systèmes d'Information", desc: 'Gérez les accès aux applications et SI de la province.' },
          { icon: '🗄️', title: 'Serveurs', desc: 'Centralisez les credentials des serveurs et Active Directory.' },
          { icon: '🌐', title: 'Systèmes Réseaux', desc: 'Gérez switches, Citrix AAL et architecture réseau.' },
          { icon: '📚', title: 'Guides Utilisateurs', desc: 'Stockez et partagez les guides en format PDF.' },
        ].map((f, i) => (
          <div key={i} style={featureCard}>
            <div style={featureIcon}>{f.icon}</div>
            <h3 style={featureTitle}>{f.title}</h3>
            <p style={featureDesc}>{f.desc}</p>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes pulse { 0%,100%{opacity:.3} 50%{opacity:.8} }
        @keyframes fadeInUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  );
}

const page = { minHeight: '100vh', background: 'linear-gradient(160deg, #050d1a 0%, #0a1628 40%, #0d1f3c 100%)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center' };
const bgOverlay = { position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(59,130,246,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(99,102,241,0.06) 0%, transparent 50%)', pointerEvents: 'none' };
const particles = { position: 'absolute', inset: 0, pointerEvents: 'none' };
const particle = { position: 'absolute', background: '#3b82f6', borderRadius: '50%', animation: 'pulse 3s ease-in-out infinite' };
const topBar = { width: '100%', maxWidth: 1100, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 32px', boxSizing: 'border-box' };
const logoArea = { display: 'flex', alignItems: 'center', gap: 12 };
const logoEmoji = { fontSize: 32 };
const logoText = { color: '#a8d4f5', fontSize: 12, fontWeight: 600 };
const logoSub = { color: '#64748b', fontSize: 11 };
const loginNavBtn = { background: 'rgba(59,130,246,0.15)', border: '1.5px solid #3b82f6', color: '#60a5fa', borderRadius: 8, padding: '8px 20px', fontWeight: 600, cursor: 'pointer', fontSize: 13 };
const hero = { textAlign: 'center', padding: '60px 32px 40px', maxWidth: 700, animation: 'fadeInUp .8s ease' };
const badge = { display: 'inline-block', background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.4)', color: '#60a5fa', borderRadius: 20, padding: '4px 16px', fontSize: 12, fontWeight: 600, marginBottom: 20, letterSpacing: '0.08em', textTransform: 'uppercase' };
const heroTitle = { color: '#fff', fontSize: 42, fontWeight: 800, lineHeight: 1.2, margin: '0 0 16px', letterSpacing: '-0.02em' };
const heroAccent = { color: '#60a5fa', display: 'block' };
const heroSub = { color: '#94a3b8', fontSize: 16, lineHeight: 1.7, margin: '0 0 32px' };
const ctaBtn = { background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', color: '#fff', border: 'none', borderRadius: 10, padding: '14px 36px', fontSize: 15, fontWeight: 700, cursor: 'pointer', boxShadow: '0 8px 24px rgba(37,99,235,0.4)', transition: 'transform .2s, box-shadow .2s' };
const features = { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, padding: '0 32px 60px', maxWidth: 1100, width: '100%', boxSizing: 'border-box' };
const featureCard = { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '24px 20px', textAlign: 'center', backdropFilter: 'blur(10px)', transition: 'transform .2s, border-color .2s' };
const featureIcon = { fontSize: 36, marginBottom: 12, display: 'block' };
const featureTitle = { color: '#e2e8f0', fontSize: 14, fontWeight: 700, margin: '0 0 8px' };
const featureDesc = { color: '#64748b', fontSize: 12, lineHeight: 1.6, margin: 0 };
