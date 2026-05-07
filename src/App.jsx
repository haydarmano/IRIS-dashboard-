import React, { useState } from 'react';
import Header from './components/Header.jsx';
import FilterPanel from './components/FilterPanel.jsx';
import MetricCards from './components/MetricCards.jsx';
import {
  CategoryBarChart, EventTypePieChart, StationBarChart, RiskGradeChart,
  MonthlyTrendChart, RiskFactorChart, MedErrorBreakdown, ReporterJobChart,
  QuarterComparisonChart,
} from './components/Charts.jsx';
import PivotTable from './components/PivotTable.jsx';
import BenchmarkEditor, { getDefaultBenchmarks } from './components/BenchmarkEditor.jsx';
import DataImport from './components/DataImport.jsx';
import DataCorrection from './components/DataCorrection.jsx';
import PatientDaysPanel from './components/PatientDaysPanel.jsx';
import SuggestedMetrics from './components/SuggestedMetrics.jsx';
import { useFilteredData } from './hooks/useFilteredData.js';
import { SAMPLE_DATA } from './data/sampleData.js';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'pivot', label: 'Pivot Analysis' },
  { id: 'comparison', label: 'Quarter Comparison' },
  { id: 'patient-days', label: 'Patient Days & Rates' },
  { id: 'benchmarks', label: 'Benchmarks' },
  { id: 'data-import', label: 'Import Data' },
  { id: 'data-correct', label: 'Correct Data' },
  { id: 'suggested', label: 'Suggested Metrics' },
];

const DEFAULT_FILTERS = {
  year: 'all', quarter: 'all', month: 'all', department: 'all',
  category: 'all', subcategory: 'all', riskGrade: 'all', station: 'all',
  riskFactor: 'all', result: 'all', reporterJob: 'all', eventType: 'all',
};

function AnonymityGauge({ anonymousPct, named, anonymous }) {
  const pct = parseFloat(anonymousPct) || 0;
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <p className="text-sm font-semibold text-gray-700 mb-3">SINA Reporter Anonymity</p>
      <div className="flex items-center gap-3 mb-2">
        <div className="flex-1 bg-gray-200 rounded-full h-4 overflow-hidden">
          <div className="h-4 bg-purple-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
        </div>
        <span className="text-sm font-bold text-purple-600">{pct}%</span>
      </div>
      <div className="flex justify-between text-xs text-gray-500">
        <span>Anonymous: {anonymous}</span>
        <span>Named: {named}</span>
      </div>
    </div>
  );
}

function NearMissRatio({ adverseEvents, nearMisses }) {
  const ratio = adverseEvents > 0 ? (nearMisses / adverseEvents).toFixed(1) : '—';
  const good = parseFloat(ratio) >= 3;
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <p className="text-sm font-semibold text-gray-700 mb-1">Near Miss : Adverse Event Ratio</p>
      <p className={`text-3xl font-bold ${good ? 'text-green-600' : 'text-amber-500'}`}>{ratio}</p>
      <p className="text-xs text-gray-500 mt-1">
        Target ≥ 3:1 — {good ? '✓ Good reporting culture' : '⚠ May indicate under-reporting'}
      </p>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [activeTab, setActiveTab] = useState('overview');
  const [allRows, setAllRows] = useState(SAMPLE_DATA);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [benchmarks, setBenchmarks] = useState(getDefaultBenchmarks());
  const [patientDays, setPatientDays] = useState(() => {
    const initial = {};
    const stations = [...new Set(SAMPLE_DATA.map(r => r.station))];
    for (const s of stations) initial[s] = '';
    return initial;
  });
  const [usingSampleData, setUsingSampleData] = useState(true);

  const metrics = useFilteredData(allRows, filters, patientDays);

  const handleImport = (rows) => {
    setAllRows(rows);
    setUsingSampleData(false);
    const stations = [...new Set(rows.map(r => r.station).filter(Boolean))];
    const pd = {};
    for (const s of stations) pd[s] = '';
    setPatientDays(pd);
    setFilters(DEFAULT_FILTERS);
  };

  const {
    filteredEvents, byCategory, byType, byStation, byMonth, byRiskGrade,
    byRiskFactor, bySubcategory, byReporterJob,
    prevQuarterData, total, anonymous, anonymousPct, stationRates,
    adverseEvents, nearMisses, medErrors,
  } = metrics;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header lang={lang} setLang={setLang} />

      {usingSampleData && (
        <div className="bg-amber-50 border-b border-amber-200 px-6 py-2.5 flex items-center justify-between">
          <p className="text-sm text-amber-800">
            <strong>Demo mode:</strong> Showing randomly generated sample data (800 events, 2025–2026).
            Go to <strong>Import Data</strong> tab to load your Excel file.
          </p>
          <button
            onClick={() => setActiveTab('data-import')}
            className="text-xs bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-800 px-3 py-1 rounded-lg transition-colors"
          >
            Import Now
          </button>
        </div>
      )}

      <main className="flex-1 p-4 md:p-6 space-y-4 max-w-screen-2xl mx-auto w-full">
        <FilterPanel allRows={allRows} filters={filters} setFilters={setFilters} />

        <div className="flex flex-wrap gap-1.5 bg-white rounded-xl border border-gray-200 shadow-sm p-2">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-4">
            <MetricCards
              metrics={metrics}
              benchmarks={benchmarks}
              patientDays={patientDays}
              prevQuarterData={prevQuarterData}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnonymityGauge anonymousPct={anonymousPct} anonymous={anonymous} named={total - anonymous} />
              <NearMissRatio adverseEvents={adverseEvents} nearMisses={nearMisses} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CategoryBarChart byCategory={byCategory} prevData={prevQuarterData} />
              <EventTypePieChart byType={byType} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <StationBarChart byStation={byStation} stationRates={stationRates} />
              <RiskGradeChart byRiskGrade={byRiskGrade} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MonthlyTrendChart byMonth={byMonth} benchmarks={benchmarks} />
              <RiskFactorChart byRiskFactor={byRiskFactor} benchmarks={benchmarks} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MedErrorBreakdown medErrors={medErrors} bySubcategory={bySubcategory} />
              <ReporterJobChart byReporterJob={byReporterJob} />
            </div>
          </div>
        )}

        {activeTab === 'pivot' && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h2 className="section-title">Pivot Analysis</h2>
            <p className="text-sm text-gray-500 mb-4">
              Cross-tabulate any two dimensions. Combine with the filters above (e.g., set a station filter,
              then pivot by Reporter Job × Category). Toggle between stacked chart and table view.
            </p>
            <PivotTable filteredEvents={filteredEvents} />
          </div>
        )}

        {activeTab === 'comparison' && (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
              <p className="font-semibold mb-1">Quarter-over-Quarter Comparison</p>
              <p className="text-xs">
                Set the <strong>Year</strong> and <strong>Quarter</strong> filters above to compare
                the selected quarter against the previous one automatically.
              </p>
            </div>
            {prevQuarterData ? (
              <>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Events', curr: total, prev: prevQuarterData.total },
                    { label: 'Adverse Events', curr: adverseEvents, prev: prevQuarterData.adverseEvents },
                    { label: 'Near Misses', curr: nearMisses, prev: prevQuarterData.nearMisses },
                    { label: 'OHS Events', curr: metrics.ohsEvents, prev: prevQuarterData.ohsEvents },
                  ].map(({ label, curr, prev }) => {
                    const diff = curr - prev;
                    const pct = prev > 0 ? ((diff / prev) * 100).toFixed(1) : '—';
                    return (
                      <div key={label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
                        <p className="text-xs text-gray-500 mb-1">{label}</p>
                        <p className="text-2xl font-bold text-gray-800">{curr}</p>
                        <p className="text-xs text-gray-400 mb-1">vs {prev} prev. quarter</p>
                        <p className={`text-sm font-semibold ${diff > 0 ? 'text-red-500' : diff < 0 ? 'text-green-500' : 'text-gray-400'}`}>
                          {diff > 0 ? '▲' : diff < 0 ? '▼' : '='} {Math.abs(diff)} ({pct}%)
                        </p>
                      </div>
                    );
                  })}
                </div>
                <QuarterComparisonChart current={metrics} prev={prevQuarterData} filters={filters} />
              </>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center text-gray-400">
                <p className="text-4xl mb-3">📅</p>
                <p>Select a specific Year and Quarter in the filters above to enable quarter comparison.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'patient-days' && (
          <PatientDaysPanel
            patientDays={patientDays}
            setPatientDays={setPatientDays}
            stationRates={stationRates}
          />
        )}

        {activeTab === 'benchmarks' && (
          <BenchmarkEditor benchmarks={benchmarks} setBenchmarks={setBenchmarks} />
        )}

        {activeTab === 'data-import' && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h2 className="section-title">Import IRIS Data</h2>
            <DataImport onImport={handleImport} rowCount={allRows.length} />
          </div>
        )}

        {activeTab === 'data-correct' && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <h2 className="section-title">Correct & Update Data</h2>
            <p className="text-sm text-gray-500 mb-4">
              Search for events with inaccurate values (e.g., wrong severity from the uploaded file)
              and correct them. Changes update the dashboard immediately.
            </p>
            <DataCorrection allRows={allRows} onUpdate={setAllRows} />
          </div>
        )}

        {activeTab === 'suggested' && <SuggestedMetrics />}
      </main>

      <footer className="bg-white border-t border-gray-200 px-6 py-3 text-center">
        <p className="text-xs text-gray-400">
          IRIS Risk Management Dashboard — {total.toLocaleString()} events loaded ·
          Hospital Patient Safety & Risk Management Platform
        </p>
      </footer>
    </div>
  );
}
