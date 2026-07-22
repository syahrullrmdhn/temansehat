import React, { useMemo } from 'react';
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';

interface AdherenceChartProps {
  dailyData: { date: string; taken: number; missed: number; skipped: number }[];
  period?: string;
}

export default function AdherenceChart({ dailyData, period = 'Minggu Ini' }: AdherenceChartProps) {
  const chartOptions: ApexOptions = useMemo(
    () => ({
      chart: {
        type: 'bar',
        stacked: true,
        toolbar: { show: false },
        fontFamily: 'Inter, system-ui, sans-serif',
      },
      plotOptions: {
        bar: {
          borderRadius: 4,
          columnWidth: '60%',
        },
      },
      colors: ['#16803C', '#C62828', '#6c757d'],
      xaxis: {
        categories: dailyData.map((d) => {
          const dt = new Date(d.date);
          return dt.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric' });
        }),
        labels: { style: { fontSize: '12px' } },
      },
      yaxis: {
        title: { text: 'Jumlah' },
        labels: { style: { fontSize: '12px' } },
      },
      legend: {
        position: 'top',
        fontSize: '13px',
        markers: { size: 4 },
      },
      fill: { opacity: 1 },
      dataLabels: { enabled: false },
      grid: { borderColor: '#e9ecef', strokeDashArray: 4 },
      tooltip: {
        y: { formatter: (val: number) => `${val} jadwal` },
      },
    }),
    [dailyData]
  );

  const series = [
    { name: 'Diminum', data: dailyData.map((d) => d.taken) },
    { name: 'Terlewat', data: dailyData.map((d) => d.missed) },
    { name: 'Dilewati', data: dailyData.map((d) => d.skipped) },
  ];

  return (
    <div role="img" aria-label={`Grafik kepatuhan ${period}`}>
      <div className="flex justify-between items-center mb-3">
        <h5 className="font-display font-bold text-slate-900 text-base mb-0">Kepatuhan Obat</h5>
        <span className="text-slate-400 text-xs font-semibold">{period}</span>
      </div>
      <Chart options={chartOptions} series={series} type="bar" height={300} />

      <table className="w-full text-xs border border-slate-200 mt-3 sr-only">
        <caption className="text-slate-500 font-semibold py-2">Data kepatuhan obat {period}</caption>
        <thead className="bg-slate-50 text-slate-500 font-bold uppercase">
          <tr>
            <th className="px-3 py-2 text-left">Tanggal</th>
            <th className="px-3 py-2 text-left">Diminum</th>
            <th className="px-3 py-2 text-left">Terlewat</th>
            <th className="px-3 py-2 text-left">Dilewati</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {dailyData.map((d) => (
            <tr key={d.date}>
              <td className="px-3 py-2 text-slate-700 font-medium">{d.date}</td>
              <td className="px-3 py-2 text-green-700 font-bold">{d.taken}</td>
              <td className="px-3 py-2 text-red-700 font-bold">{d.missed}</td>
              <td className="px-3 py-2 text-slate-500 font-bold">{d.skipped}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
