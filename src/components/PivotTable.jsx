import React, { useState, useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { getDistinctValues, countByMultiple } from '../utils/dataProcessing.js';

const FIELD_OPTIONS = [
  { value: 'category', label: 'Category' },
  { value: 'subcategory', label: 'Subcategory' },
  { value: 'event_type', label: 'Event Type' },
  { value: 'station', label: 'Station' },
  { value: 'department', label: 'Department' },
  { value: 'reporter_job', label: 'Reporter Job' },
  { value: 'risk_factor', label: 'Risk Factor' },
  { value: 'result', label: 'Result' },
  { value: 'quarter', label: 'Quarter' },
  { value: 'year', label: 'Year' },
];

const PIVOT_COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899'];

export default function PivotTable({ filteredEvents }) {
  const [rowField, setRowField] = useState('station');
  const [colField, setColField] = useState('reporter_job');
  const [showChart, setShowChart] = useState(true);

  const matrix = useMemo(
    () => countByMultiple(filteredEvents, rowField, colField),
    [filteredEvents, rowField, colField]
  );

  const rowKeys = Object.keys(matrix).sort();
  const colKeys = useMemo(() => {
    const all = new Set();
    for (const v of Object.values(matrix)) Object.keys(v).forEach(k => all.add(k));
    return Array.from(all).sort();
  }, [matrix]);

  const chartData = rowKeys.slice(0, 20).map(row => {
    const obj = { name: row };
    for (const col of colKeys) obj[col] = matrix[row]?.[col] || 0;
    return obj;
  });

  const rowTotals = rowKeys.map(r => colKeys.reduce((s, c) => s + (matrix[r]?.[c] || 0), 0));
  const colTotals = colKeys.map(c => rowKeys.reduce((s, r) => s + (matrix[r]?.[c] || 0), 0));
  const grandTotal = rowTotals.reduce((s, v) => s + v, 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-600">Rows:</label>
          <select value={rowField} onChange={e => setRowField(e.target.value)} className="select-input w-auto">
            {FIELD_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-600">Columns:</label>
          <select value={colField} onChange={e => setColField(e.target.value)} className="select-input w-auto">
            {FIELD_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <button
          onClick={() => setShowChart(s => !s)}
          className="btn-secondary ml-auto"
        >
          {showChart ? 'Show Table' : 'Show Chart'}
        </button>
      </div>

      {showChart ? (
        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <h3 className="font-semibold text-sm text-gray-800 mb-3">
            {FIELD_OPTIONS.find(f => f.value === rowField)?.label} × {FIELD_OPTIONS.find(f => f.value === colField)?.label}
          </h3>
          <ResponsiveContainer width="100%" height={360}>
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 70 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-35} textAnchor="end" interval={0} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              {colKeys.slice(0, 7).map((col, i) => (
                <Bar key={col} dataKey={col} stackId="a" fill={PIVOT_COLORS[i % PIVOT_COLORS.length]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="overflow-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="min-w-full text-xs">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="px-3 py-2 text-left font-semibold sticky left-0 bg-blue-600 z-10">
                  {FIELD_OPTIONS.find(f => f.value === rowField)?.label} \ {FIELD_OPTIONS.find(f => f.value === colField)?.label}
                </th>
                {colKeys.map(c => (
                  <th key={c} className="px-3 py-2 text-center font-medium whitespace-nowrap">{c}</th>
                ))}
                <th className="px-3 py-2 text-center font-semibold bg-blue-700">Total</th>
              </tr>
            </thead>
            <tbody>
              {rowKeys.map((row, ri) => (
                <tr key={row} className={ri % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-3 py-2 font-medium text-gray-700 sticky left-0 bg-inherit whitespace-nowrap">{row}</td>
                  {colKeys.map(col => (
                    <td key={col} className="px-3 py-2 text-center text-gray-600">
                      {matrix[row]?.[col] || '—'}
                    </td>
                  ))}
                  <td className="px-3 py-2 text-center font-semibold text-gray-800 bg-blue-50">{rowTotals[ri]}</td>
                </tr>
              ))}
              <tr className="bg-blue-50 font-semibold text-gray-800 border-t-2 border-blue-200">
                <td className="px-3 py-2 sticky left-0 bg-blue-50">Total</td>
                {colTotals.map((t, i) => (
                  <td key={i} className="px-3 py-2 text-center">{t}</td>
                ))}
                <td className="px-3 py-2 text-center bg-blue-100 font-bold">{grandTotal}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
