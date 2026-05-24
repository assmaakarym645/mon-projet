import React, { useState, useMemo } from 'react';
import { exportPDF, exportCSV } from '../services/exportUtils';

export default function DataTable({
title,
columns = [],
data = [],
onAdd,
onEdit,
onDelete,
  filterOptions = [], filterKey = '', filterLabel = 'Filtrer',
  exportFileName = 'export', loading = false,
  extraActions = null,
}) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const filtered = useMemo(() => {
    let d = data;
    if (filter && filterKey) d = d.filter(r => r[filterKey] === filter);
    if (search) {
      const s = search.toLowerCase();
      d = d.filter(row => columns.some(c => String(row[c.key] ?? '').toLowerCase().includes(s)));
    }
    return d;
  }, [data, search, filter, columns, filterKey]);

  const pages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const paginated = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const getExportData = () => filtered.map(row => columns.map(c => row[c.key] ?? ''));
  const colLabels = columns.map(c => c.label);

  return (
    <div style={wrap}>
      {/* Header */}
      <div style={header}>
        {onAdd && (
          <button style={addBtn} onClick={onAdd}>
            <span style={{ marginRight: 6 }}>＋</span> AJOUTER
          </button>
        )}
        <div style={{ flex: 1 }} />
        {/* Filter dropdown */}
        {filterOptions.length > 0 && (
          <select style={selectStyle} value={filter} onChange={e => { setFilter(e.target.value); setPage(1); }}>
            <option value="">— {filterLabel} —</option>
            {filterOptions.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        )}
        {/* Search */}
        <div style={searchWrap}>
          <span style={searchIcon}>🔍</span>
          <input
            style={searchInput}
            placeholder="Rechercher..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        {/* Export buttons */}
        <button style={iconBtn} title="Exporter PDF"
          onClick={() => exportPDF(colLabels, getExportData(), title)}>
          📄
        </button>
        <button style={iconBtn} title="Exporter CSV"
          onClick={() => exportCSV(colLabels, getExportData(), exportFileName)}>
          📊
        </button>
        {extraActions}
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={table}>
          <thead>
            <tr>
              {columns.map(c => (
                <th key={c.key} style={th}>{c.label}</th>
              ))}
              <th style={{ ...th, width: 90 }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={columns.length + 1} style={emptyCell}>
                <div style={spinner}>⏳ Chargement...</div>
              </td></tr>
            ) : paginated.length === 0 ? (
              <tr><td colSpan={columns.length + 1} style={emptyCell}>
                Aucun enregistrement trouvé.
              </td></tr>
            ) : paginated.map((row, i) => (
              <tr key={row.id ?? i} style={i % 2 === 0 ? evenRow : oddRow}
                onMouseEnter={e => e.currentTarget.style.background = '#dbeafe'}
                onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? '#fff' : '#f8fafc'}>
                {columns.map(c => (
                  <td key={c.key} style={td}>
                    {c.render ? c.render(row[c.key], row) : (row[c.key] ?? '—')}
                  </td>
                ))}
                <td style={{ ...td, textAlign: 'center' }}>
                  <button style={editBtn} onClick={() => onEdit(row)} title="Modifier">✏️</button>
                  <button style={delBtn} onClick={() => onDelete(row)} title="Supprimer">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={pagination}>
        <span style={pgInfo}>
          Lignes par page :
          <select style={pgSelect} value={rowsPerPage}
            onChange={e => { setRowsPerPage(Number(e.target.value)); setPage(1); }}>
            {[5, 10, 25].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </span>
        <span style={pgInfo}>
          {filtered.length === 0 ? '0' : (page - 1) * rowsPerPage + 1}–
          {Math.min(page * rowsPerPage, filtered.length)} sur {filtered.length}
        </span>
        <button style={pgBtn} onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
        <button style={pgBtn} onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages}>›</button>
      </div>
    </div>
  );
}

const wrap = { background: '#fff', borderRadius: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', overflow: 'hidden' };
const header = { display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', borderBottom: '1px solid #e2e8f0', flexWrap: 'wrap' };
const addBtn = { background: 'linear-gradient(135deg, #1d4ed8, #2563eb)', color: '#fff', border: 'none', borderRadius: 7, padding: '8px 18px', fontWeight: 700, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center' };
const selectStyle = { border: '1.5px solid #cbd5e1', borderRadius: 7, padding: '6px 10px', fontSize: 12, color: '#374151', background: '#f8fafc', cursor: 'pointer' };
const searchWrap = { display: 'flex', alignItems: 'center', border: '1.5px solid #cbd5e1', borderRadius: 7, overflow: 'hidden', background: '#f8fafc' };
const searchIcon = { padding: '0 8px', fontSize: 14 };
const searchInput = { border: 'none', background: 'transparent', padding: '6px 8px 6px 0', fontSize: 13, outline: 'none', minWidth: 160 };
const iconBtn = { background: '#f1f5f9', border: '1.5px solid #e2e8f0', borderRadius: 7, padding: '6px 10px', fontSize: 16, cursor: 'pointer' };
const table = { width: '100%', borderCollapse: 'collapse', fontSize: 13 };
const th = { background: 'linear-gradient(135deg, #0e2444, #1a3a6c)', color: '#a8d4f5', padding: '11px 14px', textAlign: 'left', fontWeight: 700, fontSize: 11, letterSpacing: '0.05em', textTransform: 'uppercase', whiteSpace: 'nowrap' };
const td = { padding: '10px 14px', color: '#334155', borderBottom: '1px solid #f1f5f9', verticalAlign: 'middle' };
const evenRow = { background: '#fff', transition: 'background .15s' };
const oddRow = { background: '#f8fafc', transition: 'background .15s' };
const emptyCell = { padding: 32, textAlign: 'center', color: '#94a3b8', fontSize: 14 };
const spinner = { display: 'inline-block', animation: 'spin 1s linear infinite' };
const editBtn = { background: 'none', border: 'none', fontSize: 16, cursor: 'pointer', marginRight: 4 };
const delBtn = { background: 'none', border: 'none', fontSize: 16, cursor: 'pointer' };
const pagination = { display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12, padding: '10px 16px', borderTop: '1px solid #e2e8f0' };
const pgInfo = { color: '#64748b', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 };
const pgSelect = { border: '1px solid #cbd5e1', borderRadius: 4, padding: '2px 6px', fontSize: 12 };
const pgBtn = { background: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: 5, padding: '4px 10px', cursor: 'pointer', fontSize: 14, color: '#374151' };
