import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import Papa from 'papaparse';

export const exportPDF = (columns, data, title) => {
  const doc = new jsPDF({ orientation: 'landscape' });
  doc.setFontSize(14);
  doc.text(`Province de Safi — ${title}`, 14, 16);
  doc.setFontSize(9);
  doc.text(`Généré le : ${new Date().toLocaleDateString('fr-FR')}`, 14, 22);
  autoTable(doc, {
    head: [columns],
    body: data,
    startY: 28,
    styles: { fontSize: 8 },
    headStyles: { fillColor: [14, 65, 102] },
    alternateRowStyles: { fillColor: [240, 248, 255] },
  });
  doc.save(`${title.replace(/\s+/g, '_')}.pdf`);
};

export const exportCSV = (columns, data, filename) => {
  const csvData = [columns, ...data];
  const csv = Papa.unparse(csvData);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};
