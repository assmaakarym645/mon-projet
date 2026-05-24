import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const MODULES = [
  {
    key: 'si',
    icon: '🖥️',
    title: "Systèmes d'Information",
    desc: "Gérez les accès et mots de passe des systèmes d'information classés par division.",
    path: '/systemes-information',
    gradient: 'linear-gradient(135deg, #1d4ed8 0%, #0ea5e9 100%)',
    border: '#3b82f6',
    stats: 'SI · Guides · Divisions',
  },
  {
    key: 'serveurs',
    icon: '🗄️',
    title: 'Serveurs',
    desc: 'Centralisez les credentials console et domaine de tous les serveurs de la province.',
    path: '/serveurs',
    gradient: 'linear-gradient(135deg, #0f766e 0%, #10b981 100%)',
    border: '#10b981',
    stats: 'Serveurs · AD · Guides',
  },
  {
    key: 'reseaux',
    icon: '🌐',
    title: 'Systèmes Réseaux',
    desc: 'Gérez les switches, Citrix AAL/Caïdats/Pachaliks et visualisez l\'architecture réseau.',
    path: '/systemes-reseaux',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
    border: '#8b5cf6',
    stats: 'Switches · AAL · Architecture',
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={page}>
      <Navbar />
      <div style={container}>
        {/* Page title */}
        <div style={pageHeader}>
          <h2 style={pageTitle}>Gestion des Mots de Passe & Guides Utilisateurs</h2>
          <p style={pageSub}>Sélectionnez un module pour accéder à sa gestion</p>
        </div>

        {/* Module cards */}
        <div style={grid}>
          {MODULES.map((m) => (
            <div key={m.key} style={card}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 20px 50px rgba(0,0,0,0.2), 0 0 0 2px ${m.border}`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)'; }}>
              <div style={{ ...cardTop, background: m.gradient }}>
                <span style={cardIcon}>{m.icon}</span>
                <div style={statsTag}>{m.stats}</div>
              </div>
              <div style={cardBody}>
                <h3 style={cardTitle}>{m.title}</h3>
                <p style={cardDesc}>{m.desc}</p>
                <button style={{ ...accederBtn, background: m.gradient }}
                  onClick={() => navigate(m.path)}>
                  Accéder →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </div>
  );
}

const page = { minHeight: '100vh', background: 'linear-gradient(160deg, #f0f4ff 0%, #e8f0fe 100%)' };
const container = { maxWidth: 1100, margin: '0 auto', padding: '40px 24px' };
const pageHeader = { textAlign: 'center', marginBottom: 40 };
const pageTitle = { fontSize: 24, fontWeight: 800, color: '#0f172a', margin: '0 0 8px', letterSpacing: '-0.02em' };
const pageSub = { color: '#64748b', fontSize: 14 };
const grid = { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 };
const card = { background: '#fff', borderRadius: 18, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', transition: 'transform .3s, box-shadow .3s', cursor: 'pointer', animation: 'fadeInUp .5s ease' };
const cardTop = { padding: '32px 24px 24px', display: 'flex', flexDirection: 'column', gap: 12, minHeight: 130, position: 'relative', justifyContent: 'space-between' };
const cardIcon = { fontSize: 48, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' };
const statsTag = { background: 'rgba(255,255,255,0.2)', borderRadius: 20, padding: '3px 12px', color: 'rgba(255,255,255,0.9)', fontSize: 11, fontWeight: 600, alignSelf: 'flex-start', backdropFilter: 'blur(10px)' };
const cardBody = { padding: '20px 24px 24px' };
const cardTitle = { fontSize: 17, fontWeight: 700, color: '#0f172a', margin: '0 0 8px' };
const cardDesc = { fontSize: 13, color: '#64748b', lineHeight: 1.6, margin: '0 0 20px' };
const accederBtn = { border: 'none', color: '#fff', borderRadius: 8, padding: '10px 24px', fontWeight: 700, fontSize: 13, cursor: 'pointer', width: '100%', boxShadow: '0 4px 14px rgba(0,0,0,0.2)' };
