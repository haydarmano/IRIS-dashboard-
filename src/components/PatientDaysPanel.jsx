import React from 'react';

export default function PatientDaysPanel({ patientDays, setPatientDays, stationRates }) {
  const stations = Object.keys(stationRates);

  const updateStation = (station, value) => {
    setPatientDays(d => ({ ...d, [station]: value }));
  };

  const addStation = () => {
    const name = prompt('New station name:');
    if (name && name.trim()) setPatientDays(d => ({ ...d, [name.trim()]: '' }));
  };

  const removeStation = (station) => {
    setPatientDays(d => { const n = { ...d }; delete n[station]; return n; });
  };

  const totalDays = Object.values(patientDays).reduce((s, v) => s + (Number(v) || 0), 0);

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
        <p className="font-semibold mb-1">Patient Days Calculator</p>
        <p className="text-xs">
          Enter patient days per station for the current reporting period to enable rate calculations
          (events per 1,000 patient days). These values persist while you navigate filters.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">Station Patient Days</h3>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">Total: <strong>{totalDays.toLocaleString()}</strong> days</span>
            <button onClick={addStation} className="btn-secondary text-xs">+ Add Station</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {stations.map(station => {
            const rate = stationRates[station];
            return (
              <div key={station} className="border border-gray-200 rounded-lg p-3 bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{station}</span>
                  <button onClick={() => removeStation(station)} className="text-gray-300 hover:text-red-400 text-xs">✕</button>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={patientDays[station] || ''}
                    onChange={e => updateStation(station, e.target.value)}
                    placeholder="Patient days"
                    className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                {rate && (
                  <div className="mt-2 text-xs text-gray-500 flex justify-between">
                    <span>Events: <strong>{rate.count}</strong></span>
                    <span>Rate: <strong className="text-blue-600">{rate.rate}/1k</strong></span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {stations.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <p className="text-sm">No stations found in the data. Upload your Excel file first.</p>
          </div>
        )}
      </div>

      {/* Rates table */}
      {Object.keys(stationRates).length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <h3 className="font-semibold text-gray-800 mb-3">Event Rates by Station</h3>
          <div className="overflow-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100 text-gray-600 text-xs uppercase">
                  <th className="px-3 py-2 text-left">Station</th>
                  <th className="px-3 py-2 text-right">Events</th>
                  <th className="px-3 py-2 text-right">Patient Days</th>
                  <th className="px-3 py-2 text-right">Rate /1,000 pt-days</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(stationRates)
                  .sort((a, b) => (b[1].count) - (a[1].count))
                  .map(([station, data], i) => (
                    <tr key={station} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-3 py-2 font-medium text-gray-700">{station}</td>
                      <td className="px-3 py-2 text-right text-gray-600">{data.count}</td>
                      <td className="px-3 py-2 text-right text-gray-600">
                        {data.days ? data.days.toLocaleString() : <span className="text-gray-300">—</span>}
                      </td>
                      <td className="px-3 py-2 text-right font-semibold text-blue-600">
                        {data.rate !== '—' && data.rate > 0 ? data.rate : <span className="text-gray-300">—</span>}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
