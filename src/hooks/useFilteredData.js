import { useMemo } from 'react';
import {
  applyFilters,
  deduplicateEvents,
  getAllRiskFactorRows,
  countBy,
  getPreviousQuarter,
  getQuarterFilter,
} from '../utils/dataProcessing.js';
import { getRiskGradeLabel } from '../data/irisStructure.js';

export function useFilteredData(allRows, filters, patientDays) {
  return useMemo(() => {
    // Full filtered set (all rows incl. duplicates per event)
    const filteredRaw = applyFilters(allRows, filters);
    // Unique events for counting
    const filteredEvents = deduplicateEvents(filteredRaw);
    // Risk factor rows (may have multiple per event)
    const riskFactorRows = getAllRiskFactorRows(filteredRaw);

    const total = filteredEvents.length;

    // Category breakdown
    const byCategory = countBy(filteredEvents, 'category');
    // Event type breakdown
    const byType = countBy(filteredEvents, 'event_type');
    // Station breakdown
    const byStation = countBy(filteredEvents, 'station');
    // Subcategory
    const bySubcategory = countBy(filteredEvents, 'subcategory');
    // Department
    const byDepartment = countBy(filteredEvents, 'department');
    // Reporter job
    const byReporterJob = countBy(filteredEvents, 'reporter_job');
    // Risk grade
    const byRiskGrade = {};
    for (const e of filteredEvents) {
      const g = getRiskGradeLabel(e.risk_score);
      byRiskGrade[g] = (byRiskGrade[g] || 0) + 1;
    }
    // Monthly trend
    const byMonth = {};
    for (const e of filteredEvents) {
      const key = `${e.year}-${String(e.month).padStart(2, '0')}`;
      byMonth[key] = (byMonth[key] || 0) + 1;
    }
    // Risk factors
    const byRiskFactor = countBy(riskFactorRows, 'risk_factor');
    // Results
    const byResult = countBy(filteredEvents, 'result');

    // Anonymous stats
    const anonymous = filteredEvents.filter(r => r.is_anonymous || !r.reporter_name || r.reporter_name.trim() === '').length;

    // Specific metric subsets
    const adverseEvents = filteredEvents.filter(r => r.event_type === 'Adverse Event');
    const nearMisses = filteredEvents.filter(r => r.event_type === 'Near Miss');

    // Falls
    const falls = filteredEvents.filter(r =>
      r.subcategory?.toLowerCase().includes('slip') ||
      r.subcategory?.toLowerCase().includes('fall')
    );
    const patientFalls = falls.filter(r => !r.subcategory?.toLowerCase().includes('ltcu') && !r.subcategory?.toLowerCase().includes('employee') && !r.subcategory?.toLowerCase().includes('visitor'));
    const ltcuFalls = falls.filter(r => r.subcategory?.toLowerCase().includes('ltcu'));
    const visitorFalls = falls.filter(r => r.subcategory?.toLowerCase().includes('visitor'));

    // Medication errors
    const medErrors = filteredEvents.filter(r => r.category === 'Medication Error');
    const medAE = medErrors.filter(r => r.event_type === 'Adverse Event');
    const medNM = medErrors.filter(r => r.event_type === 'Near Miss');

    // OHS events
    const ohsEvents = filteredEvents.filter(r => r.category === 'Occupational and Employee Safety');
    const needlePricks = filteredEvents.filter(r => r.subcategory?.toLowerCase().includes('needle'));

    // Patient ID errors
    const patientIdErrors = filteredEvents.filter(r =>
      r.subcategory?.toLowerCase().includes('identification')
    );

    // Quarter comparison
    let prevQuarterData = null;
    if (filters.year && filters.quarter && filters.quarter !== 'all') {
      const { year: pYear, quarter: pQuarter } = getPreviousQuarter(
        Number(filters.year), filters.quarter
      );
      const prevFilter = getQuarterFilter(pYear, pQuarter);
      const prevRaw = allRows.filter(prevFilter);
      const prevEvents = deduplicateEvents(prevRaw);
      prevQuarterData = {
        year: pYear,
        quarter: pQuarter,
        total: prevEvents.length,
        byCategory: countBy(prevEvents, 'category'),
        byStation: countBy(prevEvents, 'station'),
        byType: countBy(prevEvents, 'event_type'),
        adverseEvents: prevEvents.filter(r => r.event_type === 'Adverse Event').length,
        nearMisses: prevEvents.filter(r => r.event_type === 'Near Miss').length,
        medErrors: prevEvents.filter(r => r.category === 'Medication Error').length,
        ohsEvents: prevEvents.filter(r => r.category === 'Occupational and Employee Safety').length,
      };
    }

    // Rates per 1000 patient days
    const totalPatientDays = Object.values(patientDays).reduce((s, v) => s + (Number(v) || 0), 0);
    const getRate = (n, denom, per = 1000) =>
      denom > 0 ? ((n / denom) * per).toFixed(2) : '—';

    const stationRates = {};
    for (const [station, days] of Object.entries(patientDays)) {
      const stationCount = byStation[station] || 0;
      stationRates[station] = {
        count: stationCount,
        days: Number(days) || 0,
        rate: getRate(stationCount, Number(days) || 0),
      };
    }

    return {
      filteredEvents,
      filteredRaw,
      riskFactorRows,
      total,
      anonymous,
      anonymousPct: total > 0 ? ((anonymous / total) * 100).toFixed(1) : '0.0',
      byCategory,
      byType,
      byStation,
      bySubcategory,
      byDepartment,
      byReporterJob,
      byRiskGrade,
      byMonth,
      byRiskFactor,
      byResult,
      adverseEvents: adverseEvents.length,
      nearMisses: nearMisses.length,
      falls: { total: falls.length, patient: patientFalls.length, ltcu: ltcuFalls.length, visitor: visitorFalls.length },
      medErrors: { total: medErrors.length, ae: medAE.length, nm: medNM.length },
      ohsEvents: ohsEvents.length,
      needlePricks: needlePricks.length,
      patientIdErrors: patientIdErrors.length,
      prevQuarterData,
      totalPatientDays,
      stationRates,
      getRate: (n, per = 1000) => getRate(n, totalPatientDays, per),
    };
  }, [allRows, filters, patientDays]);
}
