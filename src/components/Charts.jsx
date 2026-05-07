import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ReferenceLine,
} from 'recharts';
import { CATEGORIES, RISK_GRADE_COLORS, MONTH_NAMES } from '../data/irisStructure.js';

const COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#06b6d4'];

function ChartCard({ title, children, hint }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
        {hint && <span className="text-xs text-gray-400">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

const SHORT = {
  'Patient Safety': 'Pt Safety',
  'Occupational and Employee Safety': 'OHS',
  'Quality of Provided Care': 'Quality',
  'Medication Error': 'Med Error',
  'General Safety': 'Gen Safety',
  'Data and Record Management': 'Data/Records',
};

export function CategoryBarChart({ byCategory, prevData }) {
  const data = Object.entries(byCategory).map(([cat, count]) => ({
    name: SHORT[cat] || cat,
    Current: count,
    Previous: prevData?.byCategory?.[cat] || 0,
  }));

  return (
    <ChartCard title="Events by Category" hint="Current vs Previous Quarter">
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-35} textAnchor="end" interval={0} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="Current" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          {prevData && <Bar dataKey="Previous" fill="#94a3b8" radius={[4, 4, 0, 0]} />}
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function EventTypePieChart({ byType }) {
  const data = Object.entries(byType).map(([name, value]) => ({ name, value }));
  const TYPE_COLORS = { 'Adverse Event': '#ef4444', 'Near Miss': '#f59e0b', 'Risk': '#3b82f6' };

  return (
    <ChartCard title="Event Type Distribution">
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
            {data.map((entry, i) => (
              <Cell key={entry.name} fill={TYPE_COLORS[entry.name] || COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function StationBarChart({ byStation, stationRates }) {
  const data = Object.entries(byStation)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([station, count]) => ({
      station,
      Count: count,
      Rate: parseFloat(stationRates[station]?.rate) || 0,
    }));

  const total = data.reduce((s, d) => s + d.Count, 0);

  return (
    <ChartCard title="Reports per Station (Top 15)" hint="Count & % of total">
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 60, left: 90, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 11 }} />
          <YAxis type="category" dataKey="station" tick={{ fontSize: 11 }} width={85} />
          <Tooltip formatter={(v, name, props) => [
            name === 'Count' ? `${v} (${((v / total) * 100).toFixed(1)}%)` : v,
            name
          ]} />
          <Bar dataKey="Count" fill="#3b82f6" radius={[0, 4, 4, 0]}
            label={{ position: 'right', fontSize: 10, formatter: (v) => `${((v / total) * 100).toFixed(0)}%` }} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function RiskGradeChart({ byRiskGrade }) {
  const order = ['Low (1-3)', 'Moderate (4-6)', 'High (7-9)', 'Extreme (10-25)'];
  const data = order.map(g => ({ name: g, Count: byRiskGrade[g] || 0 }));

  return (
    <ChartCard title="Risk Grade Distribution (Severity × Probability)">
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <Bar dataKey="Count" radius={[4, 4, 0, 0]}>
            {data.map(entry => (
              <Cell key={entry.name} fill={RISK_GRADE_COLORS[entry.name]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function MonthlyTrendChart({ byMonth, benchmarks }) {
  const sortedKeys = Object.keys(byMonth).sort();
  const data = sortedKeys.map(key => {
    const [yr, mo] = key.split('-');
    return {
      label: `${MONTH_NAMES[parseInt(mo)].slice(0, 3)} ${yr}`,
      Events: byMonth[key],
    };
  });

  return (
    <ChartCard title="Monthly Event Trend">
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" tick={{ fontSize: 10 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="Events" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
          {benchmarks.monthlyTarget && (
            <ReferenceLine y={Number(benchmarks.monthlyTarget)} stroke="#ef4444" strokeDasharray="5 5"
              label={{ value: `Target: ${benchmarks.monthlyTarget}`, position: 'right', fontSize: 10 }} />
          )}
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function RiskFactorChart({ byRiskFactor, benchmarks }) {
  const benchmarkGroups = benchmarks.riskFactorGroups || {};
  // Map raw risk factors into custom groups if defined
  const grouped = {};
  for (const [factor, count] of Object.entries(byRiskFactor)) {
    const group = Object.entries(benchmarkGroups).find(([, factors]) =>
      (factors || []).includes(factor)
    );
    const key = group ? group[0] : factor;
    grouped[key] = (grouped[key] || 0) + count;
  }

  const data = Object.entries(grouped)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([name, Count]) => ({ name, Count }));

  return (
    <ChartCard title="Top Risk Factors" hint="Click Edit Benchmarks to create custom groups">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 40, left: 140, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 11 }} />
          <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={135} />
          <Tooltip />
          <Bar dataKey="Count" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function MedErrorBreakdown({ medErrors, bySubcategory }) {
  const medSubcats = Object.entries(bySubcategory)
    .filter(([sub]) => {
      const medSubs = ['Receiving medication', 'Medical Prescription', 'Dispensing and preparation',
        'Administration', 'Allergy', 'Documentation', 'Labeling', 'Stock related issue'];
      return medSubs.some(s => sub.includes(s));
    })
    .slice(0, 8)
    .map(([name, Count]) => ({ name, Count }));

  const typeData = [
    { name: 'Adverse Event', value: medErrors.ae },
    { name: 'Near Miss', value: medErrors.nm },
    { name: 'Risk', value: medErrors.total - medErrors.ae - medErrors.nm },
  ].filter(d => d.value > 0);

  return (
    <ChartCard title="Medication Errors Breakdown">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-gray-500 mb-1 text-center">By Type</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={typeData} dataKey="value" cx="50%" cy="50%" outerRadius={70}
                label={({ name, value }) => `${value}`}>
                {typeData.map((_, i) => (
                  <Cell key={i} fill={['#ef4444', '#f59e0b', '#3b82f6'][i]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconSize={10} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1 text-center">By Sub-type</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={medSubcats} layout="vertical" margin={{ left: 10, right: 20 }}>
              <XAxis type="number" tick={{ fontSize: 9 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 9 }} width={105} />
              <Tooltip />
              <Bar dataKey="Count" fill="#ef4444" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ChartCard>
  );
}

export function ReporterJobChart({ byReporterJob }) {
  const data = Object.entries(byReporterJob)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value }));

  return (
    <ChartCard title="Reports by Reporter Job">
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%"
            innerRadius={50} outerRadius={90}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip />
          <Legend iconSize={10} />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function QuarterComparisonChart({ current, prev, filters }) {
  if (!prev) return null;

  const categories = ['Patient Safety', 'Occupational and Employee Safety', 'Quality of Provided Care',
    'Medication Error', 'General Safety', 'Data and Record Management'];

  const data = categories.map(cat => ({
    name: SHORT[cat] || cat,
    [`${filters.year} ${filters.quarter}`]: current.byCategory?.[cat] || 0,
    [`${prev.year} ${prev.quarter}`]: prev.byCategory?.[cat] || 0,
  }));

  return (
    <ChartCard title={`Quarter Comparison: ${filters.year} ${filters.quarter} vs ${prev.year} ${prev.quarter}`}>
      <ResponsiveContainer width="100%" height={270}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} angle={-35} textAnchor="end" interval={0} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <Legend />
          <Bar dataKey={`${filters.year} ${filters.quarter}`} fill="#3b82f6" radius={[4, 4, 0, 0]} />
          <Bar dataKey={`${prev.year} ${prev.quarter}`} fill="#94a3b8" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
