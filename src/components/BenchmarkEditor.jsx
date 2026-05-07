import React, { useState } from 'react';

const DEFAULT_BENCHMARKS = {
  monthlyTarget: '',
  needlePricks: '1.0',
  patientFallsRate: '3.5',
  ltcuFallsRate: '5.0',
  medErrorRate: '2.0',
  ohsRate: '1.5',
  patientIdRate: '0.5',
  customRates: {},
  riskFactorGroups: {},
  notes: '',
};

export function getDefaultBenchmarks() {
  return DEFAULT_BENCHMARKS;
}

function BenchmarkRow({ label, bKey, value, onChange, unit, description }) {
  return (
    <div className="grid grid-cols-12 gap-2 items-center py-2 border-b border-gray-100 last:border-0">
      <div className="col-span-4 md:col-span-3">
        <p className="text-sm font-medium text-gray-700">{label}</p>
        {description && <p className="text-xs text-gray-400">{description}</p>}
      </div>
      <div className="col-span-4 md:col-span-2 flex items-center gap-1">
        <input
          type="number"
          step="0.01"
          value={value || ''}
          onChange={e => onChange(bKey, e.target.value)}
          placeholder="—"
          className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {unit && <span className="text-xs text-gray-400 whitespace-nowrap">{unit}</span>}
      </div>
      <div className="col-span-4 md:col-span-7 text-xs text-gray-400">
        Enter your accreditation target or national/international benchmark value
      </div>
    </div>
  );
}

export default function BenchmarkEditor({ benchmarks, setBenchmarks }) {
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupFactors, setNewGroupFactors] = useState('');
  const [newCustomLabel, setNewCustomLabel] = useState('');
  const [newCustomValue, setNewCustomValue] = useState('');

  const set = (key, val) => setBenchmarks(b => ({ ...b, [key]: val }));

  const addGroup = () => {
    if (!newGroupName.trim()) return;
    const factors = newGroupFactors.split(',').map(f => f.trim()).filter(Boolean);
    setBenchmarks(b => ({
      ...b,
      riskFactorGroups: { ...b.riskFactorGroups, [newGroupName.trim()]: factors },
    }));
    setNewGroupName('');
    setNewGroupFactors('');
  };

  const removeGroup = (name) => {
    setBenchmarks(b => {
      const next = { ...b.riskFactorGroups };
      delete next[name];
      return { ...b, riskFactorGroups: next };
    });
  };

  const addCustomRate = () => {
    if (!newCustomLabel.trim()) return;
    setBenchmarks(b => ({
      ...b,
      customRates: { ...b.customRates, [newCustomLabel.trim()]: newCustomValue },
    }));
    setNewCustomLabel('');
    setNewCustomValue('');
  };

  const removeCustom = (key) => {
    setBenchmarks(b => {
      const next = { ...b.customRates };
      delete next[key];
      return { ...b, customRates: next };
    });
  };

  return (
    <div className="space-y-6">
      {/* Standard benchmarks */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <h3 className="font-semibold text-gray-800 mb-1">Standard Benchmarks & Targets</h3>
        <p className="text-xs text-gray-500 mb-4">
          Set your accreditation targets, national or international benchmark values.
          These are displayed alongside calculated rates on the dashboard.
        </p>
        <BenchmarkRow label="Monthly Event Target" bKey="monthlyTarget" value={benchmarks.monthlyTarget}
          onChange={set} unit="events/mo" description="Target max events per month" />
        <BenchmarkRow label="Needle Pricks Rate" bKey="needlePricks" value={benchmarks.needlePricks}
          onChange={set} unit="/100 HCW" description="OHS needle stick benchmark" />
        <BenchmarkRow label="Patient Falls Rate" bKey="patientFallsRate" value={benchmarks.patientFallsRate}
          onChange={set} unit="/1,000 pt-days" description="JCI / national benchmark" />
        <BenchmarkRow label="LTCU Resident Falls Rate" bKey="ltcuFallsRate" value={benchmarks.ltcuFallsRate}
          onChange={set} unit="/1,000 res-days" description="Long-term care benchmark" />
        <BenchmarkRow label="Medication Error Rate" bKey="medErrorRate" value={benchmarks.medErrorRate}
          onChange={set} unit="/1,000 pt-days" description="Adverse events only" />
        <BenchmarkRow label="OHS Event Rate" bKey="ohsRate" value={benchmarks.ohsRate}
          onChange={set} unit="/100 FTE" description="Occupational safety benchmark" />
        <BenchmarkRow label="Patient ID Error Rate" bKey="patientIdRate" value={benchmarks.patientIdRate}
          onChange={set} unit="/1,000 admissions" description="Identification error target" />
      </div>

      {/* Custom benchmarks */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <h3 className="font-semibold text-gray-800 mb-1">Custom Benchmarks</h3>
        <p className="text-xs text-gray-500 mb-4">Add any additional custom benchmarks to track.</p>
        <div className="space-y-2">
          {Object.entries(benchmarks.customRates || {}).map(([label, val]) => (
            <div key={label} className="flex items-center gap-3 py-1.5 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-700 flex-1">{label}</span>
              <input
                type="number" step="0.01" value={val || ''}
                onChange={e => setBenchmarks(b => ({ ...b, customRates: { ...b.customRates, [label]: e.target.value } }))}
                className="w-28 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none"
              />
              <button onClick={() => removeCustom(label)} className="text-red-400 hover:text-red-600 text-sm">✕</button>
            </div>
          ))}
          <div className="flex gap-2 mt-3">
            <input value={newCustomLabel} onChange={e => setNewCustomLabel(e.target.value)}
              placeholder="Benchmark name" className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm" />
            <input value={newCustomValue} onChange={e => setNewCustomValue(e.target.value)}
              placeholder="Value" type="number" className="w-24 border border-gray-300 rounded px-2 py-1 text-sm" />
            <button onClick={addCustomRate} className="btn-primary">Add</button>
          </div>
        </div>
      </div>

      {/* Risk factor groups */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <h3 className="font-semibold text-gray-800 mb-1">Risk Factor Custom Groups</h3>
        <p className="text-xs text-gray-500 mb-4">
          Group raw risk factors from the system into your standard categories (e.g., for benchmarking).
          List factor names separated by commas.
        </p>
        <div className="space-y-2">
          {Object.entries(benchmarks.riskFactorGroups || {}).map(([group, factors]) => (
            <div key={group} className="flex items-start gap-3 py-2 border-b border-gray-100">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700">{group}</p>
                <p className="text-xs text-gray-400">{(factors || []).join(', ')}</p>
              </div>
              <button onClick={() => removeGroup(group)} className="text-red-400 hover:text-red-600 text-sm mt-0.5">✕</button>
            </div>
          ))}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-3">
            <input value={newGroupName} onChange={e => setNewGroupName(e.target.value)}
              placeholder="Group name" className="border border-gray-300 rounded px-2 py-1 text-sm" />
            <input value={newGroupFactors} onChange={e => setNewGroupFactors(e.target.value)}
              placeholder="Factor 1, Factor 2, ..." className="md:col-span-1 border border-gray-300 rounded px-2 py-1 text-sm" />
            <button onClick={addGroup} className="btn-primary">Add Group</button>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <h3 className="font-semibold text-gray-800 mb-2">Notes / Methodology</h3>
        <textarea
          value={benchmarks.notes || ''}
          onChange={e => setBenchmarks(b => ({ ...b, notes: e.target.value }))}
          placeholder="Document your benchmark sources, calculation methods, and any deviations..."
          rows={4}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>
    </div>
  );
}
