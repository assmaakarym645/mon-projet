import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import GuidesModal from '../components/GuidesModal';
import ConfirmModal from '../components/ConfirmModal';
import { serveurAPI } from '../services/api';

const SERVER_TYPES = ['Serveur Active Directory1','Serveur Active Directory2','Serveur Web','Serveur Fichiers','Serveur Backup'];

const COLUMNS = [
  { key:'nomenclature', label:'Nomenclature' },
  { key:'adresse_ip', label:'Adresse ip',
    render: v => <code style={{ background:'#f1f5f9', padding:'2px 6px', borderRadius:4, fontSize:12 }}>{v}</code> },
  { key:'login_console',    label:'Login Console' },
  { key:'password_console', label:'MDP Console',
    render: v => <span style={{ fontFamily:'monospace', background:'#fef3c7', padding:'2px 6px', borderRadius:4, fontSize:12 }}>{v}</span> },
  { key:'login_domaine',    label:'Login Domaine' },
  { key:'password_domaine', label:'MDP Domaine',
    render: v => <span style={{ fontFamily:'monospace', background:'#fef3c7', padding:'2px 6px', borderRadius:4, fontSize:12 }}>{v}</span> },
  { key:'type', label:'Type' },
];

const FIELDS = [
  { key:'nomenclature',    label:'Nomenclature',               required:true, placeholder:'ex: SRV-AD-01' },
  { key:'adresse_ip',      label:'Adresse ip',                 required:true, placeholder:'192.168.x.x' },
  { key:'login_console',    label:"Nom d'utilisateur console",  required:true },
  { key:'password_console', label:'Mot de passe console',       required:true },
  { key:'login_domaine',    label:"Nom d'utilisateur domaine" },
  { key:'password_domaine', label:'Mot de passe domaine' },
  { key:'type', label:'Type de serveur', type:'select', required:true,
    options: SERVER_TYPES.map(t => ({ value:t, label:t })) },
];

export default function Serveurs() {
  const navigate = useNavigate();
  const [data,       setData]       = useState([]);
  const [guides,     setGuides]     = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [modal,      setModal]      = useState({ open:false, mode:'add', item:null });
  const [guidesOpen, setGuidesOpen] = useState(false);
  const [toDelete,   setToDelete]   = useState(null);

  const fetchData   = useCallback(async () => {
    setLoading(true);
    try { const r = await serveurAPI.getAll(); setData(r.data.data); } catch {}
    finally { setLoading(false); }
  }, []);
  const fetchGuides = useCallback(async () => {
    try { const r = await serveurAPI.getGuides(); setGuides(r.data.data); } catch {}
  }, []);

  useEffect(() => { fetchData(); fetchGuides(); }, [fetchData, fetchGuides]);

  const handleSave = async (form) => {
    try {
      modal.mode === 'add' ? await serveurAPI.create(form) : await serveurAPI.update(modal.item.id, form);
      setModal({ open:false }); fetchData();
    } catch (e) { alert('Erreur : ' + (e.response?.data?.message || e.message)); }
  };
  const handleDelete = async () => {
    try { await serveurAPI.delete(toDelete.id); setToDelete(null); fetchData(); } catch {}
  };
  const handleAddGuide = async ({ titre, fichier }) => {
    try { const fd = new FormData(); fd.append('titre',titre); fd.append('fichier',fichier); await serveurAPI.addGuide(fd); fetchGuides(); } catch {}
  };
  const handleDeleteGuide = async (id) => {
    try { await serveurAPI.deleteGuide(id); fetchGuides(); } catch {}
  };

  return (
    <div style={page}>
      <Navbar />
      <div style={container}>
        <div style={breadcrumb}>
          <button style={backBtn} onClick={() => navigate('/home')}>← Retour</button>
          <span style={breadTitle}>Serveurs</span>
        </div>
        <DataTable
          title="Serveurs" columns={COLUMNS} data={data} loading={loading}
          onAdd={() => setModal({ open:true, mode:'add', item:null })}
          onEdit={item => setModal({ open:true, mode:'edit', item })}
          onDelete={item => setToDelete(item)}
          filterOptions={SERVER_TYPES.map(t => ({ value:t, label:t }))}
          filterKey="type" filterLabel="Type de serveur"
          exportFileName="serveurs"
          extraActions={<button style={guidesBtn} onClick={() => setGuidesOpen(true)}>📚 GUIDES</button>}
        />
      </div>
      <FormModal open={modal.open}
        title={modal.mode === 'add' ? 'Ajouter un enregistrement' : 'Modifier un enregistrement'}
        fields={FIELDS} initialData={modal.item || {}}
        onSubmit={handleSave} onClose={() => setModal({ open:false })}
        submitLabel={modal.mode === 'add' ? 'Ajouter' : 'Modifier'} />
      <GuidesModal open={guidesOpen} onClose={() => setGuidesOpen(false)}
        guides={guides} onAdd={handleAddGuide} onDelete={handleDeleteGuide}
        title="Guides des Serveurs" />
      <ConfirmModal open={!!toDelete}
        title="Supprimer l'enregistrement"
        message={`Voulez-vous supprimer "${toDelete?.nomenclature}" ?`}
        onConfirm={handleDelete} onCancel={() => setToDelete(null)}
        confirmText="Supprimer" icon="🗑️" danger />
    </div>
  );
}

const page       = { minHeight:'100vh', background:'linear-gradient(160deg,#f0fdf4,#dcfce7)' };
const container  = { maxWidth:1200, margin:'0 auto', padding:'24px' };
const breadcrumb = { display:'flex', alignItems:'center', gap:12, marginBottom:20 };
const backBtn    = { background:'rgba(16,185,129,0.1)', border:'1.5px solid #a7f3d0', color:'#059669', borderRadius:8, padding:'6px 16px', fontWeight:600, cursor:'pointer', fontSize:13 };
const breadTitle = { fontSize:20, fontWeight:800, color:'#0f172a' };
const guidesBtn  = { background:'linear-gradient(135deg,#0f766e,#10b981)', color:'#fff', border:'none', borderRadius:7, padding:'8px 16px', fontWeight:700, fontSize:12, cursor:'pointer' };