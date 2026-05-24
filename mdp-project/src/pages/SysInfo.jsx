import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import GuidesModal from '../components/GuidesModal';
import ConfirmModal from '../components/ConfirmModal';
import { siAPI } from '../services/api';

const DIVISIONS = ['SPS', 'DFA', 'DAFP', 'DAAJ', 'DBM', 'DSIC', 'DEQ'];

const COLUMNS = [
  { key: 'nomSI', label: "Système d'Information" },
  { key: 'lien', label: 'Lien', render: v => v
    ? <a href={v} target="_blank" rel="noreferrer" style={{ color: '#2563eb', fontSize: 12 }}>{v}</a>
    : '—' },
  { key: 'loginAdmin',    label: 'Login Admin' },
  { key: 'passwordAdmin', label: 'MDP Admin',
    render: v => <span style={{ fontFamily:'monospace', background:'#f1f5f9', padding:'2px 6px', borderRadius:4, fontSize:12 }}>{v}</span> },
  { key: 'loginUser',    label: 'Login User' },
  { key: 'passwordUser', label: 'MDP User',
    render: v => <span style={{ fontFamily:'monospace', background:'#f1f5f9', padding:'2px 6px', borderRadius:4, fontSize:12 }}>{v}</span> },
  { key: 'division', label: 'Division' },
];

const FIELDS = [
  { key: 'nomSI',         label: "Système d'information", required: true },
  { key: 'lien',          label: 'Lien URL', placeholder: 'https://...' },
  { key: 'loginAdmin',    label: 'Login administrateur',        required: true },
  { key: 'passwordAdmin', label: 'Mot de passe administrateur', required: true },
  { key: 'loginUser',     label: 'Login utilisateur' },
  { key: 'passwordUser',  label: 'Mot de passe utilisateur' },
  { key: 'division', label: 'Division', type: 'select', required: true,
    options: DIVISIONS.map(d => ({ value: d, label: d })) },
];

export default function SysInfo() {
  const navigate = useNavigate();
  const [data,       setData]       = useState([]);
  const [guides,     setGuides]     = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [modal,      setModal]      = useState({ open: false, mode: 'add', item: null });
  const [guidesOpen, setGuidesOpen] = useState(false);
  const [toDelete,   setToDelete]   = useState(null);
  const [error,      setError]      = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await siAPI.getAll();
      setData(res.data.data);
    } catch { setError('Erreur lors du chargement.'); }
    finally { setLoading(false); }
  }, []);

  const fetchGuides = useCallback(async () => {
    try { const res = await siAPI.getGuides(); setGuides(res.data.data); } catch {}
  }, []);

  useEffect(() => { fetchData(); fetchGuides(); }, [fetchData, fetchGuides]);

  const handleSave = async (form) => {
    try {
      modal.mode === 'add' ? await siAPI.create(form) : await siAPI.update(modal.item.id, form);
      setModal({ open: false });
      fetchData();
    } catch (e) { alert('Erreur : ' + (e.response?.data?.message || e.message)); }
  };

  const handleDelete = async () => {
    try { await siAPI.delete(toDelete.id); setToDelete(null); fetchData(); }
    catch { alert('Erreur lors de la suppression.'); }
  };

  const handleAddGuide = async ({ titre, fichier }) => {
    try {
      const fd = new FormData(); fd.append('titre', titre); fd.append('fichier', fichier);
      await siAPI.addGuide(fd); fetchGuides();
    } catch { alert("Erreur lors de l'ajout du guide."); }
  };

  const handleDeleteGuide = async (id) => {
    try { await siAPI.deleteGuide(id); fetchGuides(); } catch {}
  };

  return (
    <div style={page}>
      <Navbar />
      <div style={container}>
        <div style={breadcrumb}>
          <button style={backBtn} onClick={() => navigate('/home')}>← Retour</button>
          <span style={breadTitle}>Systèmes d'Information</span>
        </div>
        {error && <div style={errBanner}>{error}</div>}
        <DataTable
          title="Systèmes d'Information"
          columns={COLUMNS} data={data} loading={loading}
          onAdd={() => setModal({ open: true, mode: 'add', item: null })}
          onEdit={item => setModal({ open: true, mode: 'edit', item })}
          onDelete={item => setToDelete(item)}
          filterOptions={DIVISIONS.map(d => ({ value: d, label: d }))}
          filterKey="division" filterLabel="Division"
          exportFileName="systemes_information"
          extraActions={
            <button style={guidesBtn} onClick={() => setGuidesOpen(true)}>📚 GUIDES</button>
          }
        />
      </div>
      <FormModal open={modal.open}
        title={modal.mode === 'add' ? "Ajouter un Système d'Information" : "Modifier un Système d'Information"}
        fields={FIELDS} initialData={modal.item || {}}
        onSubmit={handleSave} onClose={() => setModal({ open: false })}
        submitLabel={modal.mode === 'add' ? 'Ajouter' : 'Modifier'} />
      <GuidesModal open={guidesOpen} onClose={() => setGuidesOpen(false)}
        guides={guides} onAdd={handleAddGuide} onDelete={handleDeleteGuide}
        title="Guides des Systèmes d'Information" />
      <ConfirmModal open={!!toDelete}
        title="Supprimer l'enregistrement"
        message={`Voulez-vous supprimer "${toDelete?.nomSI}" ?`}
        onConfirm={handleDelete} onCancel={() => setToDelete(null)}
        confirmText="Supprimer" icon="🗑️" danger />
    </div>
  );
}

const page       = { minHeight:'100vh', background:'linear-gradient(160deg,#f0f4ff,#e8f0fe)' };
const container  = { maxWidth:1200, margin:'0 auto', padding:'24px' };
const breadcrumb = { display:'flex', alignItems:'center', gap:12, marginBottom:20 };
const backBtn    = { background:'rgba(37,99,235,0.1)', border:'1.5px solid #bfdbfe', color:'#1d4ed8', borderRadius:8, padding:'6px 16px', fontWeight:600, cursor:'pointer', fontSize:13 };
const breadTitle = { fontSize:20, fontWeight:800, color:'#0f172a' };
const guidesBtn  = { background:'linear-gradient(135deg,#0f766e,#10b981)', color:'#fff', border:'none', borderRadius:7, padding:'8px 16px', fontWeight:700, fontSize:12, cursor:'pointer' };
const errBanner  = { background:'#fee2e2', border:'1px solid #fca5a5', color:'#dc2626', borderRadius:8, padding:'10px 16px', marginBottom:16, fontSize:13 };
