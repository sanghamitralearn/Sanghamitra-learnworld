import { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';

// Prints each point's value above it — on single-line charts, or on the datasets marked showLabels
// in a multi-line chart (labelling every line would overlap).
const pointLabels = {
  id: 'pointLabels',
  afterDatasetsDraw(chart, _args, opts) {
    const { ctx } = chart;
    chart.data.datasets.forEach((dataset, i) => {
      if (dataset.hollow) return;
      if (!opts.enabled && !dataset.showLabels) return;
      if (!chart.isDatasetVisible(i)) return;
      chart.getDatasetMeta(i).data.forEach((point, idx) => {
        const value = dataset.data[idx];
        if (value === null || value === undefined) return;
        ctx.save();
        ctx.fillStyle = dataset.borderColor;
        ctx.font = '600 13px Poppins, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(value, point.x, point.y - 14);
        ctx.restore();
      });
    });
  }
};

// datasets: [{ label, data, color, hollow?, details? }]; values are percentages (0-100), null = no point.
// hollow: points only (no line), drawn as open circles; used for unfinished attempts, which are
// shown for context but kept out of the trend line.
export default function TrendChart({ labels, datasets, height = 280 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const single = datasets.filter((d) => !d.hollow).length === 1;
    const chart = new Chart(canvasRef.current.getContext('2d'), {
      type: 'line',
      data: {
        labels,
        datasets: datasets.map((d) => ({
          label: d.label,
          data: d.data,
          showLabels: !!d.showLabels,
          hollow: !!d.hollow,
          borderDash: d.dashed ? [6, 4] : undefined,
          borderColor: d.color,
          backgroundColor: d.hollow ? '#fff' : d.color,
          borderWidth: 3,
          showLine: !d.hollow,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBorderColor: d.hollow ? d.color : '#fff',
          pointBackgroundColor: d.hollow ? '#fff' : d.color,
          pointBorderWidth: d.hollow ? 2.5 : 2,
          tension: 0.15,
          spanGaps: true,
          clip: false, // points exactly at 100% or at the last column aren't cut in half
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        // Room above 100% for the value labels and on the right for the last label.
        layout: { padding: { top: 26, right: 22, left: 6 } },
        scales: {
          y: {
            min: 0,
            max: 100,
            ticks: { stepSize: 25, color: '#94a3b8', callback: (v) => `${v}%` },
            grid: { color: '#eef1f6' },
            border: { display: false }
          },
          x: { ticks: { color: '#94a3b8' }, grid: { display: false } }
        },
        plugins: {
          // Legend below the chart, so it never sits on top of points or labels near 100%.
          legend: { display: datasets.length > 1, position: 'bottom', align: 'center', labels: { boxWidth: 8, boxHeight: 8, usePointStyle: true, padding: 16 } },
          tooltip: {
            callbacks: {
              label: (c) => (c.dataset.hollow
                ? `${c.dataset.label}: ${c.parsed.y}% of answered questions (not in trend)`
                : `${c.dataset.label}: ${c.parsed.y}%`),
              // Optional extra lines per point: datasets[i].details[pointIndex] = ['Time: 2m 10s', ...]
              afterLabel: (c) => datasets[c.datasetIndex]?.details?.[c.dataIndex] || []
            }
          },
          pointLabels: { enabled: single }
        }
      },
      plugins: [pointLabels]
    });
    return () => chart.destroy();
  }, [labels, datasets]);

  return (
    <div style={{ position: 'relative', height }}>
      <canvas ref={canvasRef}></canvas>
    </div>
  );
}
