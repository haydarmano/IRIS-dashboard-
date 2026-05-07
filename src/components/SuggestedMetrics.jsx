import React from 'react';

// AI-suggested additional safety metrics beyond those explicitly requested
const SUGGESTED_METRICS = [
  {
    name: 'Reporting Rate Trend',
    description: 'Track the total number of reports per 1,000 patient-days over time. An increase in reporting often indicates improved safety culture, not necessarily more harm.',
    standard: 'JCI / ISMP — a high reporting rate with low harm events = strong safety culture',
    category: 'culture',
  },
  {
    name: 'Near Miss to Adverse Event Ratio',
    description: 'Heinrich\'s triangle: the ratio of near misses to adverse events. A healthy system has many near misses reported per adverse event (e.g., 10:1 or higher), showing proactive reporting.',
    standard: 'Target: ≥ 3:1 NM:AE ratio',
    category: 'culture',
  },
  {
    name: 'Time to Closure',
    description: 'Average number of days from event report to action plan closure. Measures the efficiency of the investigation and improvement cycle.',
    standard: 'JCI MS.11 — target ≤ 45 days for high-risk events',
    category: 'process',
  },
  {
    name: 'Repeat Event Rate',
    description: 'Percentage of events with the same root cause reported more than once within a 6-month period. Indicates whether action plans are effective.',
    standard: 'Target: < 5% recurrence rate for same category',
    category: 'process',
  },
  {
    name: 'Sentinel Event Rate',
    description: 'Number of sentinel (catastrophic) events per quarter. Must be tracked separately and each requires a full root-cause analysis (RCA).',
    standard: 'JCI requires RCA within 45 days of discovery',
    category: 'outcome',
  },
  {
    name: 'Infection Bundle Compliance',
    description: 'Cross-reference VAP, CAUTI, CLABSI events with compliance data to show whether bundle adherence correlates with infection rates.',
    standard: 'CDC NHSN benchmarks: CLABSI < 1.0/1,000 CL-days; CAUTI < 1.5/1,000 cath-days',
    category: 'clinical',
  },
  {
    name: 'Department Reporting Index',
    description: 'Compares the number of reports submitted by a department vs. its size/activity. Identifies departments with potential under-reporting.',
    standard: 'Internal benchmark based on FTE or patient volume',
    category: 'culture',
  },
  {
    name: 'Risk Score Distribution Shift',
    description: 'Track month-over-month change in the proportion of High/Extreme risk events. A shift toward lower risk grades suggests effective risk reduction.',
    standard: 'Target: reduce High + Extreme events by 10% per quarter',
    category: 'risk',
  },
  {
    name: 'Action Plan Completion Rate',
    description: 'Percentage of action plans completed by their deadline. Measures accountability and effectiveness of the improvement process.',
    standard: 'Target: ≥ 90% on-time closure rate',
    category: 'process',
  },
  {
    name: 'Patient Harm Index',
    description: 'Weighted harm score: (Minor × 1) + (Moderate × 3) + (Major × 9) + (Sentinel × 25). Trends more sensitive than raw event count.',
    standard: 'Internal — track quarterly trend',
    category: 'outcome',
  },
  {
    name: 'OHS Frequency Rate (OIFR)',
    description: 'Number of OHS events × 1,000,000 / total hours worked. Standard occupational injury frequency rate.',
    standard: 'Ministry of Labour / ISO 45001 benchmark varies by sector',
    category: 'ohs',
  },
  {
    name: 'Handover-Related Events',
    description: 'Track events where "Handover problem" is the subcategory or root cause. High-risk transition point in care.',
    standard: 'Target < 5% of all events attributable to handover failures',
    category: 'clinical',
  },
];

const CATEGORY_COLORS = {
  culture: 'bg-blue-100 text-blue-700',
  process: 'bg-purple-100 text-purple-700',
  outcome: 'bg-red-100 text-red-700',
  clinical: 'bg-green-100 text-green-700',
  risk: 'bg-amber-100 text-amber-700',
  ohs: 'bg-orange-100 text-orange-700',
};

export default function SuggestedMetrics() {
  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
        <p className="font-semibold mb-1">Suggested Additional Safety Metrics</p>
        <p className="text-xs">
          These metrics are recommended to provide a comprehensive picture of patient safety, safety culture,
          and system performance. They supplement the core IRIS metrics based on JCI, WHO, ISMP, and CDC NHSN standards.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SUGGESTED_METRICS.map((m, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-gray-800 text-sm">{m.name}</h3>
              <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 font-medium ${CATEGORY_COLORS[m.category] || 'bg-gray-100 text-gray-600'}`}>
                {m.category}
              </span>
            </div>
            <p className="text-xs text-gray-600 mb-2 leading-relaxed">{m.description}</p>
            <div className="bg-gray-50 rounded-lg px-3 py-1.5 text-xs text-gray-500 border border-gray-100">
              <strong>Standard:</strong> {m.standard}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <h3 className="font-semibold text-gray-800 mb-3">Implementation Notes</h3>
        <ul className="text-sm text-gray-600 space-y-2 list-disc pl-5">
          <li>
            <strong>Time to Closure & Completion Rate</strong> require the action plan deadline and closure date fields
            to be present in your IRIS export. Ensure these columns are mapped during import.
          </li>
          <li>
            <strong>OHS Frequency Rate (OIFR)</strong> requires total staff-hours worked, which can be entered
            in the Benchmarks section as a custom value.
          </li>
          <li>
            <strong>Near Miss ratio</strong> is auto-calculated from your data and visible in the Event Type pie chart.
            A ratio below 3:1 may indicate under-reporting of near misses.
          </li>
          <li>
            <strong>Infection bundle metrics</strong> (VAP, CAUTI, CLABSI) are tracked under the Infection Risk
            subcategory in Patient Safety and can be filtered directly.
          </li>
          <li>
            <strong>Department Reporting Index</strong> can be approximated by dividing reports per department by FTE —
            add FTE counts as custom benchmark values to enable this.
          </li>
        </ul>
      </div>
    </div>
  );
}
