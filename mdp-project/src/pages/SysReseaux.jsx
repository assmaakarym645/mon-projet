import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import GuidesModal from '../components/GuidesModal';
import ConfirmModal from '../components/ConfirmModal';
import { switchAPI, aalAPI, archAPI } from '../services/api';

const SWITCH_NAMES  = ['Sw-Passport','Sw-CIN','Sw-Direction','Sw-Salle'];
const CITRIX_NAMES  = ['Citrix RSU','Citrix Pachalik','Citrix Caïdat'];

const SW_COLS = [
  { key:'login',    label:'Login' },
  { key:'password', label:'Password',
    render: v => <span style={{ fontFamily:'monospace', background:'#f1f5f9', padding:'2px 6px', borderRadius:4, fontSize:12 }}>{v}</span> },
  { key:'nomHote',    label:'Nom hôte' },
  { key:'adresseMac', label:'Adresse MAC' },
  { key:'portMural',  label:'Port Mural' },
  { key:'interface',  label:'Interface' },
  { key:'division',   label:'Division' },
  { key:'VLAN',       label:'VLAN' },
];
const SW_FIELDS = [
  { key:'login',     label:'Login',    required:true },
  { key:'password',  label:'Mot de passe', required:true },
  { key:'nomHote',   label:"Nom de l'hôte" },
  { key:'adresseMac',label:'Adresse Mac' },
  { key:'portMural', label:'Port Mural' },
  { key:'interface', label:'Interface' },
  { key:'VLAN',      label:'VLAN' },
  { key:'division',  label:'Division' },
  { key:'switchNom', label:'Switch', type:'select', required:true,
    options: SWITCH_NAMES.map(s => ({ value:s, label:s })) },
];

const AAL_COLS = [
  { key:'nom', label:'Nom' },
  { key:'adresseIP', label:'Adresse IP',
    render: v => <code style={{ background:'#f1f5f9', padding:'2px 6px', borderRadius:4, fontSize:12 }}>{v}</code> },
  { key:'login',    label:'Login' },
  { key:'password', label:'Password',
    render: v => <span style={{ fontFamily:'monospace', background:'#fef3c7', padding:'2px 6px', borderRadius:4, fontSize:12 }}>{v}</span> },
  { key:'citrix', label:'Citrix' },
];
const AAL_FIELDS = [
  { key:'nom',       label:'Nom',       required:true, placeholder:'ex: RSU1' },
  { key:'adresseIP', label:'Adresse IP',required:true },
  { key:'login',     label:'Login',     required:true },
  { key:'password',  label:'Mot de passe', required:true },
  { key:'citrix', label:'Citrix', type:'select', required:true,
    options: CITRIX_NAMES.map(c => ({ value:c, label:c })) },
];

export default function SysReseaux() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('switches');

  const [switches,    setSwitches]    = useState([]);
  const [aals,        setAals]        = useState([]);
  const [swGuides,    setSwGuides]    = useState([]);
  const [aalGuides,   setAalGuides]   = useState([]);
  const [archImg,     setArchImg]     = useState(null);
  const [loadingSw,   setLoadingSw]   = useState(true);
  const [loadingAal,  setLoadingAal]  = useState(true);

  const [swModal,  setSwModal]  = useState({ open:false, mode:'add', item:null });
  const [aalModal, setAalModal] = useState({ open:false, mode:'add', item:null });
  const [swGuidesOpen,  setSwGuidesOpen]  = useState(false);
  const [aalGuidesOpen, setAalGuidesOpen] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const fetchSwitches  = useCallback(async () => {
    setLoadingSw(true);
    try { const r = await switchAPI.getAll(); setSwitches(r.data.data); } catch {}
    finally { setLoadingSw(false); }
  }, []);
  const fetchAals      = useCallback(async () => {
    setLoadingAal(true);
    try { const r = await aalAPI.getAll(); setAals(r.data.data); } catch {}
    finally { setLoadingAal(false); }
  }, []);
  const fetchSwGuides  = useCallback(async () => {
    try { const r = await switchAPI.getGuides(); setSwGuides(r.data.data); } catch {}
  }, []);
  const fetchAalGuides = useCallback(async () => {
    try { const r = await aalAPI.getGuides(); setAalGuides(r.data.data); } catch {}
  }, []);
  const fetchArch      = useCallback(async () => {
    try { const r = await archAPI.get(); if (r.data.data) setArchImg(r.data.data.url); } catch {}
  }, []);

  useEffect(() => { fetchSwitches(); fetchSwGuides(); fetchAals(); fetchAalGuides(); fetchArch(); }, []);

  const handleSwSave = async (form) => {
    try {
      swModal.mode === 'add' ? await switchAPI.create(form) : await switchAPI.update(swModal.item.id, form);
      setSwModal({ open:false }); fetchSwitches();
    } catch (e) { alert('Erreur : ' + (e.response?.data?.message || e.message)); }
  };
  const handleAalSave = async (form) => {
    try {
      aalModal.mode === 'add' ? await aalAPI.create(form) : await aalAPI.update(aalModal.item.id, form);
      setAalModal({ open:false }); fetchAals();
    } catch (e) { alert('Erreur : ' + (e.response?.data?.message || e.message)); }
  };
  const handleDelete = async () => {
    try {
      tab === 'switches' ? await switchAPI.delete(toDelete.id) : await aalAPI.delete(toDelete.id);
      setToDelete(null);
      tab === 'switches' ? fetchSwitches() : fetchAals();
    } catch {}
  };
  const handleUploadArch = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const fd = new FormData(); fd.append('image', file);
      const r = await archAPI.upload(fd); setArchImg(r.data.data.url);
    } catch { alert('Erreur upload.'); }
  };

  const TABS = [
    { key:'switches',     label:'🔀 Salle Serveurs',           color:'#7c3aed' },
    { key:'aals',         label:'🖧 Aals/Caïdats/Pachaliks',   color:'#2563eb' },
    { key:'architecture', label:'🗺️ Architecture',             color:'#0f766e' },
  ];

  return (
    <div style={page}>
      <Navbar />
      <div style={container}>
        <div style={breadcrumb}>
          <button style={backBtn} onClick={() => navigate('/home')}>← Retour</button>
          <span style={breadTitle}>Systèmes Réseaux</span>
        </div>

        <div style={tabBar}>
          {TABS.map(t => (
            <button key={t.key}
              style={{ ...tabBtn, ...(tab === t.key ? { borderColor:t.color, color:t.color, background:`${t.color}18`, fontWeight:700 } : {}) }}
              onClick={() => setTab(t.key)}>{t.label}</button>
          ))}
        </div>

        {tab === 'switches' && (
          <DataTable title="Salle Serveurs — Switches"
            columns={SW_COLS} data={switches} loading={loadingSw}
            onAdd={() => setSwModal({ open:true, mode:'add', item:null })}
            onEdit={item => setSwModal({ open:true, mode:'edit', item })}
            onDelete={item => setToDelete(item)}
            filterOptions={SWITCH_NAMES.map(s => ({ value:s, label:s }))}
            filterKey="switchNom" filterLabel="Switch"
            exportFileName="switches"
            extraActions={<button style={guidesBtn} onClick={() => setSwGuidesOpen(true)}>📚 GUIDES</button>}
          />
        )}

        {tab === 'aals' && (
          <DataTable title="AAls / Caïdats / Pachaliks"
            columns={AAL_COLS} data={aals} loading={loadingAal}
            onAdd={() => setAalModal({ open:true, mode:'add', item:null })}
            onEdit={item => setAalModal({ open:true, mode:'edit', item })}
            onDelete={item => setToDelete(item)}
            filterOptions={CITRIX_NAMES.map(c => ({ value:c, label:c }))}
            filterKey="citrix" filterLabel="Citrix"
            exportFileName="aals_caidats_pachaliks"
            extraActions={<button style={guidesBtn} onClick={() => setAalGuidesOpen(true)}>📚 GUIDES</button>}
          />
        )}

        {tab === 'architecture' && (
          <div style={archCard}>
            <h3 style={archTitle}>🗺️ Architecture Réseau — Province de Safi</h3>
            {archImg ? (
              <div style={{ textAlign:'center' }}>
                <img src={archImg} alt="Architecture réseau" style={{ maxWidth:'100%', borderRadius:10, boxShadow:'0 4px 20px rgba(0,0,0,0.1)' }} />
                <div style={{ marginTop:16, display:'flex', gap:10, justifyContent:'center' }}>
                  <a href={archImg} target="_blank" rel="noreferrer" style={dlBtn}>👁️ Consulter</a>
                  <a href={archImg} download style={dlBtn}>⬇️ Télécharger</a>
                  <label style={{ ...dlBtn, cursor:'pointer' }}>
                    🔄 Remplacer
                    <input type="file" accept="image/*,application/pdf" style={{ display:'none' }} onChange={handleUploadArch} />
                  </label>
                </div>
              </div>
            ) : (
              <div style={{ textAlign:'center', padding:'48px 0' }}>
                <div style={{ fontSize:48, marginBottom:12 }}>🖼️</div>
                <p style={{ color:'#94a3b8', marginBottom:20 }}>Aucune image d'architecture disponible.</p>
                <label style={uploadBtn}>
                  📤 Importer une image
                  <input type="file" accept="image/*,application/pdf" style={{ display:'none' }} onChange={handleUploadArch} />
                </label>
              </div>
            )}
          </div>
        )}
      </div>

      <FormModal open={swModal.open}
        title={swModal.mode === 'add' ? 'Ajouter un enregistrement' : 'Modifier un enregistrement'}
        fields={SW_FIELDS} initialData={swModal.item || {}}
        onSubmit={handleSwSave} onClose={() => setSwModal({ open:false })}
        submitLabel={swModal.mode === 'add' ? 'Ajouter' : 'Modifier'} />

      <FormModal open={aalModal.open}
        title={aalModal.mode === 'add' ? 'Ajouter un enregistrement' : 'Modifier un enregistrement'}
        fields={AAL_FIELDS} initialData={aalModal.item || {}}
        onSubmit={handleAalSave} onClose={() => setAalModal({ open:false })}
        submitLabel={aalModal.mode === 'add' ? 'Ajouter' : 'Modifier'} />

      <GuidesModal open={swGuidesOpen} onClose={() => setSwGuidesOpen(false)}
        guides={swGuides}
        onAdd={async ({ titre, fichier }) => { try { const fd=new FormData(); fd.append('titre',titre); fd.append('fichier',fichier); await switchAPI.addGuide(fd); fetchSwGuides(); } catch {} }}
        onDelete={async id => { try { await switchAPI.deleteGuide(id); fetchSwGuides(); } catch {} }}
        title="Guides de Salle des Serveurs" />

      <GuidesModal open={aalGuidesOpen} onClose={() => setAalGuidesOpen(false)}
        guides={aalGuides}
        onAdd={async ({ titre, fichier }) => { try { const fd=new FormData(); fd.append('titre',titre); fd.append('fichier',fichier); await aalAPI.addGuide(fd); fetchAalGuides(); } catch {} }}
        onDelete={async id => { try { await aalAPI.deleteGuide(id); fetchAalGuides(); } catch {} }}
        title="Guides Aals/Caïdats/Pachaliks" />

      <ConfirmModal open={!!toDelete}
        title="Supprimer l'enregistrement"
        message="Voulez-vous supprimer cet enregistrement ?"
        onConfirm={handleDelete} onCancel={() => setToDelete(null)}
        confirmText="Supprimer" icon="🗑️" danger />
    </div>
  );
}

const page       = { minHeight:'100vh', background:'linear-gradient(160deg,#faf5ff,#ede9fe)' };
const container  = { maxWidth:1200, margin:'0 auto', padding:'24px' };
const breadcrumb = { display:'flex', alignItems:'center', gap:12, marginBottom:20 };
const backBtn    = { background:'rgba(124,58,237,0.1)', border:'1.5px solid #ddd6fe', color:'#7c3aed', borderRadius:8, padding:'6px 16px', fontWeight:600, cursor:'pointer', fontSize:13 };
const breadTitle = { fontSize:20, fontWeight:800, color:'#0f172a' };
const tabBar     = { display:'flex', gap:8, marginBottom:20, flexWrap:'wrap' };
const tabBtn     = { padding:'9px 20px', borderRadius:8, border:'1.5px solid #e2e8f0', background:'#fff', color:'#64748b', fontWeight:600, fontSize:13, cursor:'pointer', transition:'all .2s' };
const guidesBtn  = { background:'linear-gradient(135deg,#7c3aed,#8b5cf6)', color:'#fff', border:'none', borderRadius:7, padding:'8px 16px', fontWeight:700, fontSize:12, cursor:'pointer' };
const archCard   = { background:'#fff', borderRadius:14, padding:32, boxShadow:'0 4px 20px rgba(0,0,0,0.08)' };
const archTitle  = { fontSize:17, fontWeight:700, color:'#0f172a', marginTop:0, marginBottom:24 };
const uploadBtn  = { background:'linear-gradient(135deg,#0f766e,#10b981)', color:'#fff', border:'none', borderRadius:8, padding:'10px 24px', fontWeight:700, cursor:'pointer', display:'inline-block' };
const dlBtn      = { background:'#e0f2fe', color:'#0369a1', border:'none', borderRadius:8, padding:'8px 16px', fontWeight:600, cursor:'pointer', textDecoration:'none', display:'inline-block', fontSize:13 };
