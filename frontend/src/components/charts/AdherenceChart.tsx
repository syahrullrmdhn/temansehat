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
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Kepatuhan Obat</h5>
        <span className="text-muted small">{period}</span>
      </div>
      <Chart options={chartOptions} series={series} type="bar" height={300} />

      {/* Accessible data table fallback */}
      <table className="table table-sm table-bordered mt-3 sr-only">
        <caption>Data kepatuhan obat {period}</caption>
        <thead>
          <tr>
            <th>Tanggal</th>
            <th>Diminum</th>
            <th>Terlewat</th>
            <th>Dilewati</th>
          </tr>
        </thead>
        <tbody>
          {dailyData.map((d) => (
            <tr key={d.date}>
              <td>{d.date}</td>
              <td>{d.taken}</td>
              <td>{d.missed}</td>
              <td>{d.skipped}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
