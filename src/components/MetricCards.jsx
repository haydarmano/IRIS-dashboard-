import React from 'react';

function Metric({ title, value, sub, color = 'blue', badge, delta, small }) {
  const colorMap = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    green: 'bg-green-50 border-green-200 text-green-700',
    red: 'bg-red-50 border-red-200 text-red-700',
    amber: 'bg-amber-50 border-amber-200 text-amber-700',
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
    cyan: 'bg-cyan-50 border-cyan-200 text-cyan-700',
  };
  const dotColors = {
    blue: 'bg-blue-500', green: 'bg-green-500', red: 'bg-red-500',
    amber: 'bg-amber-500', purple: 'bg-purple-500', cyan: 'bg-cyan-500',
  };

  return (
    <div className={`metric-card border-l-4 ${colorMap[color]}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${dotColors[color]} mt-1`} />
          <p className="text-sm font-medium text-gray-600 leading-tight">{title}</p>
        </div>
        {badge && (
          <span className="text-xs bg-white border border-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
            {badge}
          </span>
        )}
      </div>
      <div className="mt-3">
        <div className={`text-3xl font-bold ${small ? 'text-2xl' : ''} text-gray-900`}>{value}</div>
        {sub && <p className="text-xs text-gray-500 mt-1">{sub}</p>}
        {delta !== undefined && delta !== null && (
          <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${Number(delta) >= 0 ? 'text-red-600' : 'text-green-600'}`}>
            <span>{Number(delta) >= 0 ? '▲' : '▼'}</span>
            <span>{Math.abs(delta)} vs prev. quarter</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MetricCards({ metrics, benchmarks, patientDays, prevQuarterData }) {
  const { total, adverseEvents, nearMisses, falls, medErrors, ohsEvents,
    needlePricks, patientIdErrors, anonymous, anonymousPct, totalPatientDays, getRate } = metrics;

  const delta = (curr, prev) => {
    if (prev == null || prev === undefined) return null;
    return curr - prev;
  };

  return (
    <div className="space-y-4">
      {/* Row 1 - Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Metric
          title="Total Events Reported"
          value={total}
          color="blue"
          delta={prevQuarterData ? delta(total, prevQuarterData.total) : null}
          sub={`Period total — all categories`}
        />
        <Metric
          title="Adverse Events"
          value={adverseEvents}
          sub={`${total > 0 ? ((adverseEvents / total) * 100).toFixed(1) : 0}% of reports`}
          color="red"
          delta={prevQuarterData ? delta(adverseEvents, prevQuarterData.adverseEvents) : null}
        />
        <Metric
          title="Near Misses"
          value={nearMisses}
          sub={`${total > 0 ? ((nearMisses / total) * 100).toFixed(1) : 0}% of reports`}
          color="amber"
          delta={prevQuarterData ? delta(nearMisses, prevQuarterData.nearMisses) : null}
        />
        <Metric
          title="Anonymous Reports (SINA)"
          value={`${anonymousPct}%`}
          sub={`${anonymous} of ${total} reporters unnamed`}
          color="purple"
        />
      </div>

      {/* Row 2 - Rates */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Metric
          title="All Events Rate"
          value={getRate(total)}
          sub={`Per 1,000 patient days${totalPatientDays ? ` (${totalPatientDays.toLocaleString()} days)` : ' — enter patient days below'}`}
          color="blue"
          badge="/1,000 pt-days"
        />
        <Metric
          title="Medication Error Rate — AE"
          value={getRate(medErrors.ae)}
          sub={`Adverse events only (${medErrors.ae} total)`}
          color="red"
          badge="/1,000 pt-days"
          delta={prevQuarterData ? delta(medErrors.ae, prevQuarterData.medErrors) : null}
        />
        <Metric
          title="Medication Error Rate — NM"
          value={getRate(medErrors.nm)}
          sub={`Near misses only (${medErrors.nm} total)`}
          color="amber"
          badge="/1,000 pt-days"
        />
        <Metric
          title="OHS Events"
          value={ohsEvents}
          sub={`Occupational & employee safety`}
          color="purple"
          delta={prevQuarterData ? delta(ohsEvents, prevQuarterData.ohsEvents) : null}
        />
      </div>

      {/* Row 3 - Falls & specific */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Metric
          title="Patient Falls"
          value={falls.patient}
          sub={`Rate: ${getRate(falls.patient)}/1,000 pt-days`}
          color="red"
          badge="falls"
        />
        <Metric
          title="LTCU Resident Falls"
          value={falls.ltcu}
          sub={`Rate: ${getRate(falls.ltcu)}/1,000 resident-days`}
          color="amber"
          badge="LTCU"
        />
        <Metric
          title="Needle Pricks"
          value={needlePricks}
          sub={`OHS — sharps injury benchmark: ${benchmarks.needlePricks || '—'}/100 HCW`}
          color="red"
          badge="OHS"
        />
        <Metric
          title="Patient ID Errors"
          value={patientIdErrors}
          sub={`Rate: ${getRate(patientIdErrors)}/1,000 admissions`}
          color="cyan"
        />
      </div>
    </div>
  );
}
