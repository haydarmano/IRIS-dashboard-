import React, { useMemo } from 'react';
import { CATEGORIES, EVENT_TYPES, RISK_GRADES, MONTH_NAMES } from '../data/irisStructure.js';
import { getDistinctValues } from '../utils/dataProcessing.js';

const Sel = ({ label, value, onChange, options, allLabel = 'All' }) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">{label}</label>
    <select value={value} onChange={e => onChange(e.target.value)} className="select-input">
      <option value="all">{allLabel}</option>
      {options.map(o => (
        <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
      ))}
    </select>
  </div>
);

export default function FilterPanel({ allRows, filters, setFilters }) {
  const years = useMemo(() => getDistinctValues(allRows, 'year').sort().reverse(), [allRows]);
  const departments = useMemo(() => getDistinctValues(allRows, 'department'), [allRows]);
  const stations = useMemo(() => getDistinctValues(allRows, 'station'), [allRows]);
  const riskFactors = useMemo(() => getDistinctValues(allRows, 'risk_factor'), [allRows]);
  const results = useMemo(() => getDistinctValues(allRows, 'result'), [allRows]);
  const reporterJobs = useMemo(() => getDistinctValues(allRows, 'reporter_job'), [allRows]);

  const subcategories = useMemo(() => {
    if (!filters.category || filters.category === 'all') {
      return getDistinctValues(allRows, 'subcategory');
    }
    const catSubs = CATEGORIES[filters.category]?.subcategories || {};
    return Object.keys(catSubs);
  }, [allRows, filters.category]);

  const set = (key) => (val) => setFilters(f => ({ ...f, [key]: val }));

  const months = MONTH_NAMES.slice(1).map((name, i) => ({ label: name, value: String(i + 1) }));
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];

  const reset = () => setFilters({
    year: 'all', quarter: 'all', month: 'all', department: 'all',
    category: 'all', subcategory: 'all', riskGrade: 'all', station: 'all',
    riskFactor: 'all', result: 'all', reporterJob: 'all', eventType: 'all',
  });

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-800 flex items-center gap-2">
          <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
          </svg>
          Filters
        </h2>
        <button onClick={reset} className="text-xs text-blue-600 hover:text-blue-800 underline">
          Reset all
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-12 gap-3">
        <div className="col-span-2 sm:col-span-1 xl:col-span-1">
          <Sel label="Year" value={filters.year} onChange={set('year')} options={years} />
        </div>
        <div className="col-span-2 sm:col-span-1 xl:col-span-1">
          <Sel label="Quarter" value={filters.quarter} onChange={set('quarter')} options={quarters} />
        </div>
        <div className="col-span-2 sm:col-span-1 xl:col-span-1">
          <Sel label="Month" value={filters.month} onChange={set('month')} options={months} />
        </div>
        <div className="col-span-2 sm:col-span-1 xl:col-span-2">
          <Sel label="Department" value={filters.department} onChange={set('department')} options={departments} />
        </div>
        <div className="col-span-2 sm:col-span-2 xl:col-span-2">
          <Sel label="Category" value={filters.category} onChange={val => setFilters(f => ({ ...f, category: val, subcategory: 'all' }))}
            options={Object.keys(CATEGORIES)} />
        </div>
        <div className="col-span-2 sm:col-span-2 xl:col-span-2">
          <Sel label="Subcategory" value={filters.subcategory} onChange={set('subcategory')} options={subcategories} />
        </div>
        <div className="col-span-2 sm:col-span-1 xl:col-span-1">
          <Sel label="Risk Grade" value={filters.riskGrade} onChange={set('riskGrade')} options={RISK_GRADES} />
        </div>
        <div className="col-span-2 sm:col-span-1 xl:col-span-1">
          <Sel label="Station" value={filters.station} onChange={set('station')} options={stations} />
        </div>
        <div className="col-span-2 sm:col-span-2 xl:col-span-2">
          <Sel label="Risk Factor" value={filters.riskFactor} onChange={set('riskFactor')} options={riskFactors} />
        </div>
        <div className="col-span-2 sm:col-span-1 xl:col-span-1">
          <Sel label="Result" value={filters.result} onChange={set('result')} options={results} />
        </div>
        <div className="col-span-2 sm:col-span-1 xl:col-span-1">
          <Sel label="Reporter Job" value={filters.reporterJob} onChange={set('reporterJob')} options={reporterJobs} />
        </div>
        <div className="col-span-2 sm:col-span-1 xl:col-span-2">
          <Sel label="Event Type" value={filters.eventType} onChange={set('eventType')} options={EVENT_TYPES} />
        </div>
      </div>
    </div>
  );
}
