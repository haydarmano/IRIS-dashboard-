import { getRiskGradeLabel, QUARTER_MONTHS } from '../data/irisStructure.js';

// Deduplicate by event_id - keep one row per unique event for counting
export function deduplicateEvents(rows) {
  const seen = new Set();
  const unique = [];
  for (const row of rows) {
    if (!seen.has(row.event_id)) {
      seen.add(row.event_id);
      unique.push(row);
    }
  }
  return unique;
}

// All rows (including duplicates) useful for risk factor frequency analysis
export function getAllRiskFactorRows(rows) {
  return rows.filter(r => r.risk_factor && r.risk_factor !== '');
}

export function applyFilters(rows, filters) {
  return rows.filter(row => {
    if (filters.year && filters.year !== 'all' && String(row.year) !== String(filters.year)) return false;
    if (filters.quarter && filters.quarter !== 'all' && row.quarter !== filters.quarter) return false;
    if (filters.month && filters.month !== 'all' && String(row.month) !== String(filters.month)) return false;
    if (filters.department && filters.department !== 'all' && row.department !== filters.department) return false;
    if (filters.category && filters.category !== 'all' && row.category !== filters.category) return false;
    if (filters.subcategory && filters.subcategory !== 'all' && row.subcategory !== filters.subcategory) return false;
    if (filters.riskGrade && filters.riskGrade !== 'all') {
      const grade = getRiskGradeLabel(row.risk_score);
      if (grade !== filters.riskGrade) return false;
    }
    if (filters.station && filters.station !== 'all' && row.station !== filters.station) return false;
    if (filters.riskFactor && filters.riskFactor !== 'all' && row.risk_factor !== filters.riskFactor) return false;
    if (filters.result && filters.result !== 'all' && row.result !== filters.result) return false;
    if (filters.reporterJob && filters.reporterJob !== 'all' && row.reporter_job !== filters.reporterJob) return false;
    if (filters.eventType && filters.eventType !== 'all' && row.event_type !== filters.eventType) return false;
    return true;
  });
}

export function getDistinctValues(rows, field) {
  const vals = new Set();
  for (const row of rows) {
    if (row[field] != null && row[field] !== '') vals.add(String(row[field]));
  }
  return Array.from(vals).sort();
}

export function countBy(rows, field) {
  const counts = {};
  for (const row of rows) {
    const val = row[field] || 'Unknown';
    counts[val] = (counts[val] || 0) + 1;
  }
  return counts;
}

export function countByMultiple(rows, field1, field2) {
  const counts = {};
  for (const row of rows) {
    const v1 = row[field1] || 'Unknown';
    const v2 = row[field2] || 'Unknown';
    if (!counts[v1]) counts[v1] = {};
    counts[v1][v2] = (counts[v1][v2] || 0) + 1;
  }
  return counts;
}

export function getQuarterFilter(year, quarter) {
  const months = QUARTER_MONTHS[quarter] || [];
  return (row) => String(row.year) === String(year) && months.includes(row.month);
}

export function getPreviousQuarter(year, quarter) {
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
  const idx = quarters.indexOf(quarter);
  if (idx === 0) return { year: year - 1, quarter: 'Q4' };
  return { year, quarter: quarters[idx - 1] };
}

export function calculateRate(count, denominator, per = 1000) {
  if (!denominator || denominator === 0) return null;
  return ((count / denominator) * per).toFixed(2);
}

export function getAnonymousStats(rows) {
  const unique = deduplicateEvents(rows);
  const total = unique.length;
  const anonymous = unique.filter(r => r.is_anonymous || !r.reporter_name || r.reporter_name.trim() === '').length;
  const named = total - anonymous;
  return {
    total,
    anonymous,
    named,
    anonymousPct: total > 0 ? ((anonymous / total) * 100).toFixed(1) : '0.0',
    namedPct: total > 0 ? ((named / total) * 100).toFixed(1) : '0.0',
  };
}

export function monthlyTrend(rows, year) {
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  return months.map(m => ({
    month: m,
    count: rows.filter(r => r.year === year && r.month === m).length,
  }));
}

export function parseExcelDate(serial) {
  // Excel serial date to JS Date
  if (typeof serial === 'number') {
    const date = new Date((serial - 25569) * 86400 * 1000);
    return date;
  }
  if (typeof serial === 'string') {
    return new Date(serial);
  }
  return null;
}

export function normalizeRow(row, columnMap) {
  // Map flexible column names from uploaded Excel to internal schema
  const get = (key) => {
    const col = columnMap[key];
    return col ? row[col] : undefined;
  };

  const dateRaw = get('date');
  let date = null, year = null, month = null, quarter = null;
  if (dateRaw) {
    const d = typeof dateRaw === 'number' ? parseExcelDate(dateRaw) : new Date(dateRaw);
    if (!isNaN(d)) {
      date = d.toISOString().split('T')[0];
      year = d.getFullYear();
      month = d.getMonth() + 1;
      quarter = month <= 3 ? 'Q1' : month <= 6 ? 'Q2' : month <= 9 ? 'Q3' : 'Q4';
    }
  }

  const severity = parseFloat(get('severity')) || 0;
  const probability = parseFloat(get('probability')) || 0;
  const riskScore = severity * probability;
  const reporterName = get('reporter_name') || '';

  return {
    event_id: get('event_id') || '',
    date,
    year,
    month,
    quarter,
    category: get('category') || '',
    subcategory: get('subcategory') || '',
    sub_subcategory: get('sub_subcategory') || '',
    event_type: get('event_type') || '',
    severity,
    probability,
    risk_score: riskScore,
    station: get('station') || '',
    department: get('department') || '',
    reporter_job: get('reporter_job') || '',
    reporter_name: reporterName,
    is_anonymous: !reporterName || reporterName.trim() === '',
    risk_factor: get('risk_factor') || '',
    result: get('result') || '',
    investigator_analysis: get('investigator_analysis') || '',
    action_plan: get('action_plan') || '',
    comment: get('comment') || '',
    row_type: 'main',
  };
}
