import React, { useState, useMemo } from 'react';
import { getRiskGradeLabel } from '../data/irisStructure.js';

const EDITABLE_FIELDS = [
  { key: 'category', label: 'Category', type: 'text' },
  { key: 'subcategory', label: 'Subcategory', type: 'text' },
  { key: 'event_type', label: 'Event Type', type: 'select', options: ['Adverse Event', 'Near Miss', 'Risk'] },
  { key: 'severity', label: 'Severity (1-5)', type: 'number', min: 1, max: 5 },
  { key: 'probability', label: 'Probability (1-5)', type: 'number', min: 1, max: 5 },
  { key: 'station', label: 'Station', type: 'text' },
  { key: 'department', label: 'Department', type: 'text' },
  { key: 'result', label: 'Result', type: 'text' },
];

export default function DataCorrection({ allRows, onUpdate }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [edits, setEdits] = useState({});
  const [saved, setSaved] = useState(new Set());

  const eventIds = useMemo(() => {
    const ids = [...new Set(allRows.map(r => r.event_id))].sort();
    if (!search) return ids.slice(0, 100);
    return ids.filter(id => id.toLowerCase().includes(search.toLowerCase())).slice(0, 100);
  }, [allRows, search]);

  const selectedRows = useMemo(
    () => allRows.filter(r => r.event_id === selected),
    [allRows, selected]
  );

  const firstRow = selectedRows[0];

  const handleSave = () => {
    if (!selected) return;
    const updated = allRows.map(row => {
      if (row.event_id !== selected) return row;
      const newRow = { ...row };
      for (const [k, v] of Object.entries(edits)) {
        newRow[k] = v;
        if (k === 'severity' || k === 'probability') {
          newRow.risk_score = (parseFloat(newRow.severity) || 0) * (parseFloat(newRow.probability) || 0);
        }
      }
      return newRow;
    });
    onUpdate(updated);
    setSaved(s => new Set([...s, selected]));
    setEdits({});
  };

  const setEdit = (key, val) => setEdits(e => ({ ...e, [key]: val }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Event list */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <h3 className="font-semibold text-gray-800 mb-3 text-sm">Select Event</h3>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by Event ID..."
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <div className="space-y-1 max-h-[420px] overflow-auto">
          {eventIds.map(id => (
            <button
              key={id}
              onClick={() => { setSelected(id); setEdits({}); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between ${
                selected === id ? 'bg-blue-600 text-white' : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <span>{id}</span>
              {saved.has(id) && <span className="text-xs ml-1">✓</span>}
            </button>
          ))}
          {eventIds.length === 100 && (
            <p className="text-xs text-gray-400 text-center pt-2">Search to narrow results</p>
          )}
        </div>
      </div>

      {/* Editor */}
      <div className="md:col-span-2 space-y-4">
        {!selected ? (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center text-gray-400">
            <p className="text-4xl mb-3">🔍</p>
            <p>Select an event from the list to view and edit its data</p>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-gray-800">{selected}</h3>
                  <p className="text-xs text-gray-500">
                    {selectedRows.length} row(s) in dataset •
                    Date: {firstRow?.date} •
                    Risk Score: {firstRow?.risk_score} ({getRiskGradeLabel(firstRow?.risk_score || 0)})
                  </p>
                </div>
                <button onClick={handleSave} className="btn-primary" disabled={Object.keys(edits).length === 0}>
                  Save Changes
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {EDITABLE_FIELDS.map(f => {
                  const currentVal = edits[f.key] !== undefined ? edits[f.key] : (firstRow?.[f.key] ?? '');
                  const changed = edits[f.key] !== undefined;
                  return (
                    <div key={f.key}>
                      <label className="block text-xs font-medium text-gray-600 mb-1">
                        {f.label}
                        {changed && <span className="ml-1 text-amber-500 text-xs">• edited</span>}
                      </label>
                      {f.type === 'select' ? (
                        <select value={currentVal} onChange={e => setEdit(f.key, e.target.value)}
                          className={`select-input ${changed ? 'border-amber-400 bg-amber-50' : ''}`}>
                          {f.options.map(o => <option key={o}>{o}</option>)}
                        </select>
                      ) : (
                        <input
                          type={f.type}
                          min={f.min}
                          max={f.max}
                          value={currentVal}
                          onChange={e => setEdit(f.key, f.type === 'number' ? parseFloat(e.target.value) : e.target.value)}
                          className={`select-input ${changed ? 'border-amber-400 bg-amber-50' : ''}`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Auto-calculated risk */}
              {(edits.severity || edits.probability) && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg text-sm">
                  <span className="font-medium text-blue-800">New Risk Score: </span>
                  <span className="text-blue-700">
                    {((parseFloat(edits.severity) || firstRow?.severity || 0) *
                      (parseFloat(edits.probability) || firstRow?.probability || 0))} —
                    {getRiskGradeLabel(
                      (parseFloat(edits.severity) || firstRow?.severity || 0) *
                      (parseFloat(edits.probability) || firstRow?.probability || 0)
                    )}
                  </span>
                </div>
              )}
            </div>

            {/* All rows for this event */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
              <h4 className="font-semibold text-gray-700 text-sm mb-2">All rows for {selected}</h4>
              <div className="overflow-auto">
                <table className="min-w-full text-xs">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="px-2 py-1 text-left">Row</th>
                      <th className="px-2 py-1 text-left">Risk Factor</th>
                      <th className="px-2 py-1 text-left">Result</th>
                      <th className="px-2 py-1 text-left">Comment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedRows.map((row, i) => (
                      <tr key={i} className={i % 2 === 0 ? '' : 'bg-gray-50'}>
                        <td className="px-2 py-1 text-gray-500">{i + 1}</td>
                        <td className="px-2 py-1 text-gray-700">{row.risk_factor || '—'}</td>
                        <td className="px-2 py-1 text-gray-700">{row.result || '—'}</td>
                        <td className="px-2 py-1 text-gray-500">{row.comment || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
