import React, { useState, useRef } from 'react';
import * as XLSX from 'xlsx';
import { normalizeRow } from '../utils/dataProcessing.js';

const REQUIRED_FIELDS = [
  { key: 'event_id', label: 'Event ID' },
  { key: 'date', label: 'Date' },
  { key: 'category', label: 'Category' },
  { key: 'event_type', label: 'Event Type' },
  { key: 'station', label: 'Station' },
];
const OPTIONAL_FIELDS = [
  { key: 'subcategory', label: 'Subcategory' },
  { key: 'sub_subcategory', label: 'Sub-subcategory' },
  { key: 'department', label: 'Department' },
  { key: 'reporter_job', label: 'Reporter Job' },
  { key: 'reporter_name', label: 'Reporter Name (for anonymity check)' },
  { key: 'severity', label: 'Severity (1-5)' },
  { key: 'probability', label: 'Probability (1-5)' },
  { key: 'risk_factor', label: 'Risk Factor' },
  { key: 'result', label: 'Result' },
  { key: 'investigator_analysis', label: 'Investigator Analysis' },
  { key: 'action_plan', label: 'Action Plan' },
  { key: 'comment', label: 'Comment' },
];

export default function DataImport({ onImport, rowCount }) {
  const [step, setStep] = useState('upload'); // upload | map | done
  const [rawRows, setRawRows] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [columnMap, setColumnMap] = useState({});
  const [error, setError] = useState('');
  const [preview, setPreview] = useState([]);
  const inputRef = useRef();

  const handleFile = (file) => {
    setError('');
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const wb = XLSX.read(e.target.result, { type: 'array', cellDates: true });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const json = XLSX.utils.sheet_to_json(ws, { defval: '' });
        if (json.length === 0) { setError('Empty sheet — check your file.'); return; }
        const hdrs = Object.keys(json[0]);
        setHeaders(hdrs);
        setRawRows(json);
        setPreview(json.slice(0, 3));
        // Auto-map by fuzzy match
        const autoMap = {};
        const allFields = [...REQUIRED_FIELDS, ...OPTIONAL_FIELDS];
        for (const f of allFields) {
          const match = hdrs.find(h =>
            h.toLowerCase().replace(/[\s_-]/g, '').includes(f.key.replace(/_/g, ''))
            || f.label.toLowerCase().replace(/[\s_-]/g, '').includes(h.toLowerCase().replace(/[\s_-]/g, ''))
          );
          if (match) autoMap[f.key] = match;
        }
        setColumnMap(autoMap);
        setStep('map');
      } catch (err) {
        setError(`Could not read file: ${err.message}`);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleImport = () => {
    const normalized = rawRows.map(row => normalizeRow(row, columnMap));
    onImport(normalized);
    setStep('done');
  };

  if (step === 'done') {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Data Imported Successfully</h3>
        <p className="text-gray-500 text-sm mb-4">{rowCount?.toLocaleString()} rows loaded. The dashboard is now showing your data.</p>
        <button onClick={() => setStep('upload')} className="btn-secondary">Import Another File</button>
      </div>
    );
  }

  if (step === 'map') {
    return (
      <div className="space-y-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-800 font-medium">
            {rawRows.length.toLocaleString()} rows found. Map your Excel columns to IRIS fields below.
            Auto-mapped fields are pre-filled. Adjust as needed.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h3 className="font-semibold text-gray-800 mb-3">Column Mapping</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[...REQUIRED_FIELDS, ...OPTIONAL_FIELDS].map(f => (
              <div key={f.key} className="flex items-center gap-2">
                <label className="text-sm text-gray-600 w-44 shrink-0">
                  {f.label}
                  {REQUIRED_FIELDS.find(r => r.key === f.key) && (
                    <span className="text-red-500 ml-0.5">*</span>
                  )}
                </label>
                <select
                  value={columnMap[f.key] || ''}
                  onChange={e => setColumnMap(m => ({ ...m, [f.key]: e.target.value }))}
                  className="select-input flex-1"
                >
                  <option value="">— not mapped —</option>
                  {headers.map(h => <option key={h} value={h}>{h}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <h3 className="font-semibold text-gray-800 mb-2 text-sm">Data Preview (first 3 rows)</h3>
          <div className="overflow-auto text-xs">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-100">
                  {headers.slice(0, 10).map(h => (
                    <th key={h} className="px-2 py-1 text-left text-gray-600 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {preview.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? '' : 'bg-gray-50'}>
                    {headers.slice(0, 10).map(h => (
                      <td key={h} className="px-2 py-1 text-gray-500 whitespace-nowrap max-w-32 overflow-hidden text-ellipsis">
                        {String(row[h]).slice(0, 30)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={() => setStep('upload')} className="btn-secondary">Back</button>
          <button onClick={handleImport} className="btn-primary">
            Import {rawRows.length.toLocaleString()} Rows
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-blue-300 bg-blue-50 rounded-xl p-12 text-center cursor-pointer hover:bg-blue-100 transition-colors"
      >
        <div className="text-5xl mb-4">📂</div>
        <p className="text-lg font-semibold text-gray-700 mb-1">Drop your Excel file here</p>
        <p className="text-sm text-gray-500">or click to browse — .xlsx / .xls / .csv supported</p>
        <input ref={inputRef} type="file" accept=".xlsx,.xls,.csv" className="hidden"
          onChange={e => e.target.files[0] && handleFile(e.target.files[0])} />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">{error}</div>
      )}

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800 space-y-1">
        <p className="font-semibold">Excel Format Notes:</p>
        <ul className="list-disc pl-5 space-y-1 text-xs">
          <li>Multiple rows per Event ID are supported — events are deduplicated for counting (one count per unique Event ID)</li>
          <li>Extra rows per event (risk factors, comments) are preserved for qualitative analysis</li>
          <li>Ensure your file has column headers in the first row</li>
          <li>Date columns can be Excel serial dates or text (YYYY-MM-DD format)</li>
          <li>Reporter name field: blank = anonymous, filled = named reporter</li>
          <li>Risk score is auto-calculated as Severity × Probability if both columns are mapped</li>
        </ul>
      </div>
    </div>
  );
}
