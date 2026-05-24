import React from 'react';

export default function ConfirmModal({ open, title, message, onConfirm, onCancel, confirmText = 'Confirmer', cancelText = 'Annuler', icon = '❓', danger = false }) {
  if (!open) return null;
  return (
    <div style={overlay}>
      <div style={modal}>
        <div style={iconWrap}>{icon}</div>
        <h3 style={titleStyle}>{title}</h3>
        <p style={msgStyle}>{message}</p>
        <div style={btns}>
          <button style={cancelBtn} onClick={onCancel}>{cancelText}</button>
          <button style={danger ? dangerBtn : confirmBtn} onClick={onConfirm}>{confirmText}</button>
        </div>
      </div>
    </div>
  );
}

export function ErrorModal({ open, message, onClose }) {
  if (!open) return null;
  return (
    <div style={overlay}>
      <div style={modal}>
        <div style={{ ...iconWrap, background: '#fee2e2' }}>❌</div>
        <h3 style={{ ...titleStyle, color: '#dc2626' }}>Erreur de connexion</h3>
        <p style={msgStyle}>{message}</p>
        <div style={btns}>
          <button style={confirmBtn} onClick={onClose}>OK</button>
        </div>
      </div>
    </div>
  );
}

export function SuccessModal({ open, message, onClose }) {
  if (!open) return null;
  return (
    <div style={overlay}>
      <div style={modal}>
        <div style={{ ...iconWrap, background: '#dcfce7' }}>✅</div>
        <h3 style={{ ...titleStyle, color: '#16a34a' }}>Succès</h3>
        <p style={msgStyle}>{message}</p>
        <div style={btns}>
          <button style={{ ...confirmBtn, background: '#16a34a' }} onClick={onClose}>OK</button>
        </div>
      </div>
    </div>
  );
}

const overlay = {
  position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999,
  backdropFilter: 'blur(4px)',
};
const modal = {
  background: '#fff', borderRadius: 16, padding: '32px 40px',
  textAlign: 'center', maxWidth: 420, width: '90%',
  boxShadow: '0 20px 60px rgba(0,0,0,0.3)', animation: 'fadeIn .2s ease',
};
const iconWrap = {
  width: 60, height: 60, borderRadius: '50%', background: '#fef9c3',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: 28, margin: '0 auto 16px',
};
const titleStyle = { margin: '0 0 8px', color: '#1e293b', fontSize: 18, fontWeight: 700 };
const msgStyle = { color: '#64748b', fontSize: 14, lineHeight: 1.6, margin: '0 0 24px' };
const btns = { display: 'flex', gap: 12, justifyContent: 'center' };
const cancelBtn = {
  padding: '9px 24px', borderRadius: 8, border: '1.5px solid #cbd5e1',
  background: '#f8fafc', color: '#475569', fontWeight: 600, cursor: 'pointer', fontSize: 13,
};
const confirmBtn = {
  padding: '9px 24px', borderRadius: 8, border: 'none',
  background: 'linear-gradient(135deg, #1d4ed8, #2563eb)',
  color: '#fff', fontWeight: 600, cursor: 'pointer', fontSize: 13,
};
const dangerBtn = {
  ...confirmBtn,
  background: 'linear-gradient(135deg, #b91c1c, #dc2626)',
};
