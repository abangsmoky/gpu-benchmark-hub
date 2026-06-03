import React, { useRef, useEffect } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

function BenchmarkChart({ benchmarkKey, gpus, benchmark, colorAmd, colorNvidia }) {
  const chartRef = useRef(null)

  const labels = gpus.map(g => g.name)
  const backgroundColors = gpus.map(g =>
    g.vendor === 'amd' ? colorAmd : colorNvidia
  )
  const borderColors = gpus.map(g =>
    g.vendor === 'amd' ? colorAmd : colorNvidia
  )

  const data = {
    labels,
    datasets: [
      {
        label: benchmark.label,
        data: benchmark.values,
        backgroundColor: backgroundColors.map(c => c + 'cc'),
        borderColor: borderColors,
        borderWidth: 1.5,
        borderRadius: 4,
        borderSkipped: false,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 1.6,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#1a1d27',
        titleColor: '#e4e6eb',
        bodyColor: '#e4e6eb',
        borderColor: '#2d3140',
        borderWidth: 1,
        padding: 10,
        displayColors: true,
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: ${context.parsed.y} ${benchmark.unit}`
          },
          afterLabel: function (context) {
            const gpu = gpus[context.dataIndex]
            const extras = []
            if (gpu.vram) extras.push(`VRAM: ${gpu.vram}`)
            if (gpu.tdp) extras.push(`TDP: ${gpu.tdp}`)
            if (gpu.arch) extras.push(`Arch: ${gpu.arch}`)
            if (gpu.rocm) extras.push(gpu.rocm)
            if (gpu.cuda) extras.push(gpu.cuda)
            return extras
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: '#2d314044',
          drawBorder: false,
        },
        ticks: {
          color: '#8b8fa3',
          font: {
            size: 11,
            weight: '500',
          },
          maxRotation: 25,
        },
      },
      y: {
        grid: {
          color: '#2d314044',
          drawBorder: false,
        },
        ticks: {
          color: '#8b8fa3',
          font: {
            size: 11,
          },
          callback: function (value) {
            return value + ' ' + benchmark.unit
          },
        },
        title: {
          display: true,
          text: benchmark.unit,
          color: '#8b8fa3',
          font: { size: 11 },
        },
      },
    },
    animation: {
      duration: 800,
      easing: 'easeOutQuart',
    },
  }

  // Determine if full-width for memory bandwidth (large spread)
  const isFullWidth = benchmarkKey === 'memory_bw' || benchmarkKey === 'fp16_tflops'

  return (
    <div className={`chart-card ${isFullWidth ? 'full-width' : ''}`}>
      <h3>{benchmark.label}</h3>
      <p className="chart-subtitle">
        {benchmarkKey.includes('tflops')
          ? 'Higher = better theoretical peak throughput'
          : benchmarkKey === 'memory_bw'
            ? 'Higher = faster data feed to compute units'
            : benchmarkKey === 'vram'
              ? 'Larger models require more VRAM headroom'
              : 'Higher = better real-world inference throughput'}
      </p>
      <Bar ref={chartRef} data={data} options={options} />
    </div>
  )
}

export default BenchmarkChart
