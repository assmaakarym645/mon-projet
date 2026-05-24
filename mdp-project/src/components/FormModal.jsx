import React, { useState, useEffect } from 'react';

export default function FormModal({ open, title, fields, initialData = {}, onSubmit, onClose, submitLabel = 'Enregistrer' }) {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      const init = {};
      fields.forEach(f => { init[f.key] = initialData[f.key] ?? ''; });
      setForm(init);
      setErrors({});
    }
  }, [open, initialData]);

  const validate = () => {
    const e = {};
    fields.forEach(f => {
      if (f.required && !form[f.key]) e[f.key] = 'Ce champ est requis.';
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    await onSubmit(form);
    setLoading(false);
  };

  if (!open) return null;

  return (
    <div style={overlay}>
      <div style={modal}>
        <div style={modalHeader}>
          <h2 style={modalTitle}>{title}</h2>
          <button style={closeBtn} onClick={onClose}>✕</button>
        </div>
        <div style={modalBody}>
          <div style={grid}>
            {fields.map(f => (
              <div key={f.key} style={f.fullWidth ? { ...fieldWrap, gridColumn: '1/-1' } : fieldWrap}>
                <label style={label}>
                  {f.label}
                  {f.required && <span style={{ color: '#e53e3e' }}> *</span>}
                </label>
                {f.type === 'select' ? (
                  <select style={input} value={form[f.key] || ''} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}>
                    <option value="">— Sélectionner —</option>
                    {f.options?.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                ) : f.type === 'file' ? (
                  <input type="file" accept=".pdf" style={input}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.files[0] }))} />
                ) : (
                  <input
                    style={{ ...input, borderColor: errors[f.key] ? '#e53e3e' : '#e2e8f0' }}
                    type={f.type || 'text'}
                    placeholder={f.placeholder || f.label}
                    value={form[f.key] || ''}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  />
                )}
                {errors[f.key] && <span style={errText}>{errors[f.key]}</span>}
              </div>
            ))}
          </div>
        </div>
        <div style={modalFooter}>
          <button style={cancelBtn} onClick={onClose} disabled={loading}>Annuler</button>
          <button style={submitBtn} onClick={handleSubmit} disabled={loading}>
            {loading ? '⏳ En cours...' : submitLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

const overlay = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9998, backdropFilter: 'blur(3px)' };
const modal = { background: '#fff', borderRadius: 14, width: '90%', maxWidth: 680, maxHeight: '90vh', display: 'flex', flexDirection: 'column', boxShadow: '0 24px 60px rgba(0,0,0,0.25)' };
const modalHeader = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 24px', borderBottom: '1px solid #e2e8f0', background: 'linear-gradient(135deg, #0e2444, #1a3a6c)', borderRadius: '14px 14px 0 0' };
const modalTitle = { margin: 0, color: '#a8d4f5', fontSize: 17, fontWeight: 700 };
const closeBtn = { background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: 6, width: 30, height: 30, cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' };
const modalBody = { padding: '20px 24px', overflowY: 'auto', flex: 1 };
const grid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 20px' };
const fieldWrap = { display: 'flex', flexDirection: 'column', gap: 4 };
const label = { fontSize: 12, fontWeight: 600, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.04em' };
const input = { border: '1.5px solid #e2e8f0', borderRadius: 7, padding: '9px 12px', fontSize: 13, color: '#1e293b', outline: 'none', background: '#f8fafc', width: '100%', boxSizing: 'border-box' };
const errText = { color: '#e53e3e', fontSize: 11 };
const modalFooter = { display: 'flex', justifyContent: 'flex-end', gap: 10, padding: '14px 24px', borderTop: '1px solid #e2e8f0' };
const cancelBtn = { padding: '9px 22px', borderRadius: 7, border: '1.5px solid #cbd5e1', background: '#f8fafc', color: '#475569', fontWeight: 600, cursor: 'pointer', fontSize: 13 };
const submitBtn = { padding: '9px 22px', borderRadius: 7, border: 'none', background: 'linear-gradient(135deg, #1d4ed8, #2563eb)', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: 13 };
