import React, { useState } from 'react';
import ConfirmModal from './ConfirmModal';

export default function GuidesModal({ open, onClose, guides = [], onAdd, onDelete, title = 'Guides' }) {
  const [showAdd, setShowAdd] = useState(false);
  const [addTitle, setAddTitle] = useState('');
  const [addFile, setAddFile] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    if (!addTitle || !addFile) return;
    setLoading(true);
    await onAdd({ titre: addTitle, fichier: addFile });
    setAddTitle(''); setAddFile(null); setShowAdd(false);
    setLoading(false);
  };

  const handleDelete = async () => {
    await onDelete(toDelete.id);
    setToDelete(null);
  };

  if (!open) return null;

  return (
    <>
      <div style={overlay}>
        <div style={modal}>
          <div style={header}>
            <h2 style={headerTitle}>📚 {title}</h2>
            <button style={closeBtn} onClick={onClose}>✕</button>
          </div>

          <div style={body}>
            <button style={addBtn} onClick={() => setShowAdd(s => !s)}>
              {showAdd ? '✕ Annuler' : '＋ Ajouter un Guide PDF'}
            </button>

            {showAdd && (
              <div style={addForm}>
                <input style={inp} placeholder="Titre du guide" value={addTitle}
                  onChange={e => setAddTitle(e.target.value)} />
                <input type="file" accept=".pdf" style={inp}
                  onChange={e => setAddFile(e.target.files[0])} />
                <div style={{ display: 'flex', gap: 8 }}>
                  <button style={submitBtn} onClick={handleAdd} disabled={loading}>
                    {loading ? '⏳' : 'Ajouter'}
                  </button>
                  <button style={cancelBtn} onClick={() => setShowAdd(false)}>Retour</button>
                </div>
              </div>
            )}

            <div style={grid}>
              {guides.length === 0 ? (
                <p style={{ color: '#94a3b8', gridColumn: '1/-1', textAlign: 'center', padding: 24 }}>
                  Aucun guide disponible.
                </p>
              ) : guides.map((g, i) => (
                <div key={g.id ?? i} style={card}>
                  <div style={pdfIcon}>📄</div>
                  <div style={cardTitle}>{g.titre}</div>
                  <div style={cardActions}>
                    <a href={g.url} target="_blank" rel="noreferrer" style={viewBtn} title="Consulter">👁️</a>
                    <a href={g.url} download style={viewBtn} title="Télécharger">⬇️</a>
                    <button style={delBtn} onClick={() => setToDelete(g)} title="Supprimer">🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        open={!!toDelete}
        title="Supprimer le guide"
        message={`Voulez-vous supprimer "${toDelete?.titre}" ?`}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
        confirmText="Supprimer"
        icon="🗑️"
        danger
      />
    </>
  );
}

const overlay = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9997, backdropFilter: 'blur(3px)' };
const modal = { background: '#fff', borderRadius: 14, width: '90%', maxWidth: 760, maxHeight: '88vh', display: 'flex', flexDirection: 'column', boxShadow: '0 24px 60px rgba(0,0,0,0.3)' };
const header = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', background: 'linear-gradient(135deg, #0e2444, #1a3a6c)', borderRadius: '14px 14px 0 0' };
const headerTitle = { margin: 0, color: '#a8d4f5', fontSize: 17, fontWeight: 700 };
const closeBtn = { background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: 6, width: 30, height: 30, cursor: 'pointer', fontSize: 14 };
const body = { padding: '20px 24px', overflowY: 'auto', flex: 1 };
const addBtn = { background: 'linear-gradient(135deg, #1d4ed8, #2563eb)', color: '#fff', border: 'none', borderRadius: 7, padding: '8px 18px', fontWeight: 700, fontSize: 13, cursor: 'pointer', marginBottom: 16 };
const addForm = { background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: 10, padding: 16, marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 10 };
const inp = { border: '1.5px solid #e2e8f0', borderRadius: 7, padding: '8px 12px', fontSize: 13, outline: 'none', background: '#fff' };
const submitBtn = { background: '#1d4ed8', color: '#fff', border: 'none', borderRadius: 7, padding: '8px 20px', fontWeight: 700, cursor: 'pointer' };
const cancelBtn = { background: '#f1f5f9', color: '#475569', border: '1.5px solid #e2e8f0', borderRadius: 7, padding: '8px 16px', fontWeight: 600, cursor: 'pointer' };
const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 };
const card = { border: '1.5px solid #e2e8f0', borderRadius: 10, padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, textAlign: 'center', background: '#f8fafc', transition: 'box-shadow .2s' };
const pdfIcon = { fontSize: 40 };
const cardTitle = { fontSize: 12, fontWeight: 600, color: '#334155', wordBreak: 'break-word' };
const cardActions = { display: 'flex', gap: 6 };
const viewBtn = { background: '#e0f2fe', border: 'none', borderRadius: 6, padding: '5px 8px', fontSize: 14, cursor: 'pointer', textDecoration: 'none' };
const delBtn = { background: '#fee2e2', border: 'none', borderRadius: 6, padding: '5px 8px', fontSize: 14, cursor: 'pointer' };
