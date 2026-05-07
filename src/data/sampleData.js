// Sample data matching the IRIS Excel format
// Multiple rows per event ID (one per risk factor or comment)
// This is placeholder data - upload your Excel file to replace it

import { CATEGORIES, EVENT_TYPES } from './irisStructure.js';

const categoryKeys = Object.keys(CATEGORIES);
const stations = [
  'Emergency', 'ICU', 'CCU', 'NICU', 'Pediatrics', 'Surgery',
  'Orthopedics', 'Obstetrics', 'Pharmacy', 'Radiology', 'Laboratory',
  'Cardiology', 'Neurology', 'Oncology', 'LTCU', 'Outpatient', 'Administration'
];
const departments = [
  'Nursing', 'Medical', 'Pharmacy', 'Allied Health', 'Administration',
  'Support Services', 'Radiology', 'Laboratory'
];
const reporterJobs = [
  'Nurse', 'Physician', 'Pharmacist', 'Technician', 'Administrator',
  'Resident', 'Intern', 'Allied Health Professional', 'Support Staff'
];
const riskFactors = [
  'Lack of training', 'Communication breakdown', 'Understaffing',
  'Equipment failure', 'Protocol not followed', 'Workload/fatigue',
  'Environmental hazard', 'System failure', 'Patient factor',
  'Medication-related', 'Documentation gap'
];
const results = [
  'No harm', 'Minor harm', 'Moderate harm', 'Major harm',
  'Sentinel event', 'Near miss intercepted', 'Near miss not intercepted'
];

function rng(seed) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff; };
}

function randomChoice(arr, rand) { return arr[Math.floor(rand() * arr.length)]; }

export function generateSampleData(count = 800) {
  const rand = rng(42);
  const data = [];
  let eventId = 1000;

  for (let i = 0; i < count; i++) {
    const eventIdStr = `EVT-${String(eventId++).padStart(5, '0')}`;
    const year = rand() > 0.4 ? 2026 : 2025;
    const month = Math.floor(rand() * 12) + 1;
    const day = Math.floor(rand() * 28) + 1;
    const date = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const category = randomChoice(categoryKeys, rand);
    const subcatKeys = Object.keys(CATEGORIES[category].subcategories);
    const subcategory = randomChoice(subcatKeys, rand);
    const subcat = CATEGORIES[category].subcategories[subcategory];
    const subSubKeys = subcat?.subcategories ? Object.keys(subcat.subcategories) : [];
    const subSubcategory = subSubKeys.length > 0 ? randomChoice(subSubKeys, rand) : '';
    const eventType = randomChoice(EVENT_TYPES, rand);
    const severity = Math.floor(rand() * 5) + 1;
    const probability = Math.floor(rand() * 5) + 1;
    const riskScore = severity * probability;
    const station = randomChoice(stations, rand);
    const department = randomChoice(departments, rand);
    const job = randomChoice(reporterJobs, rand);
    const isAnonymous = rand() > 0.7;
    const reporterName = isAnonymous ? '' : `Reporter ${Math.floor(rand() * 500)}`;
    const numRiskFactors = Math.floor(rand() * 3) + 1;

    for (let r = 0; r < numRiskFactors; r++) {
      data.push({
        event_id: eventIdStr,
        date,
        year,
        month,
        quarter: month <= 3 ? 'Q1' : month <= 6 ? 'Q2' : month <= 9 ? 'Q3' : 'Q4',
        category,
        subcategory,
        sub_subcategory: subSubcategory,
        event_type: eventType,
        severity,
        probability,
        risk_score: riskScore,
        station,
        department,
        reporter_job: job,
        reporter_name: reporterName,
        is_anonymous: isAnonymous,
        risk_factor: randomChoice(riskFactors, rand),
        result: randomChoice(results, rand),
        investigator_analysis: r === 0 ? 'Analysis completed.' : '',
        action_plan: r === 0 ? 'Action taken.' : '',
        comment: r > 0 ? `Additional finding ${r}` : '',
        row_type: r === 0 ? 'main' : 'risk_factor',
      });
    }
  }
  return data;
}

export const SAMPLE_DATA = generateSampleData(800);
