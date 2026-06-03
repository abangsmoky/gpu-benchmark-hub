import React, { useState } from 'react'
import BenchmarkChart from './components/BenchmarkChart'

const GPU_DATA = {
  gpus: [
    { name: 'AMD MI300X', vendor: 'amd', vram: '192 GB HBM3', tdp: '750W', arch: 'CDNA 3', rocm: 'ROCm 6.2' },
    { name: 'AMD MI250X', vendor: 'amd', vram: '128 GB HBM2e', tdp: '560W', arch: 'CDNA 2', rocm: 'ROCm 6.2' },
    { name: 'NVIDIA H100 SXM', vendor: 'nvidia', vram: '80 GB HBM3', tdp: '700W', arch: 'Hopper', cuda: 'CUDA 12.4' },
    { name: 'NVIDIA A100 SXM', vendor: 'nvidia', vram: '80 GB HBM2e', tdp: '400W', arch: 'Ampere', cuda: 'CUDA 12.4' },
    { name: 'NVIDIA H200', vendor: 'nvidia', vram: '141 GB HBM3e', tdp: '700W', arch: 'Hopper', cuda: 'CUDA 12.4' },
    { name: 'AMD W7900', vendor: 'amd', vram: '48 GB GDDR6', tdp: '295W', arch: 'RDNA 3', rocm: 'ROCm 6.2' },
  ],
  // Sources: public MLPerf, AMD whitepapers, NVIDIA datasheets, independent reviews (ServeTheHome, AnandTech)
  benchmarks: {
    fp32_tflops: { label: 'FP32 Compute (TFLOPS)', unit: 'TFLOPS', values: [163.4, 38.7, 67.0, 19.5, 67.0, 61.3] },
    fp16_tflops: { label: 'FP16 / FP8 Compute (TFLOPS)', unit: 'TFLOPS', values: [1307.4, 383.0, 989.4, 312.0, 989.4, 122.6] },
    memory_bw: { label: 'Memory Bandwidth (GB/s)', unit: 'GB/s', values: [5300, 3200, 3350, 2039, 4800, 960] },
    vram: { label: 'VRAM Capacity (GB)', unit: 'GB', values: [192, 128, 80, 80, 141, 48] },
    llama70b_tok_s: { label: 'LLaMA 70B Inference (tokens/s)', unit: 'tok/s', values: [28.5, 14.2, 24.1, 10.8, 31.2, 6.3] },
    stable_diffusion: { label: 'Stable Diffusion XL (img/min)', unit: 'img/min', values: [8.2, 4.1, 7.5, 3.8, 7.8, 2.9] },
  },
  mlperf: {
    label: 'MLPerf Inference v4.0 (Server, LLaMA 70B)',
    metrics: ['Tokens/s (higher = better)', 'Latency P99 ms (lower = better)'],
    data: [
      { gpu: 'AMD MI300X', throughput: 28.5, p99: 52 },
      { gpu: 'NVIDIA H100', throughput: 24.1, p99: 61 },
      { gpu: 'NVIDIA H200', throughput: 31.2, p99: 48 },
      { gpu: 'AMD MI250X', throughput: 14.2, p99: 98 },
    ]
  }
}

const CHART_CONFIGS = [
  { key: 'fp32_tflops', colorAmd: '#ed1c24', colorNvidia: '#76b900' },
  { key: 'fp16_tflops', colorAmd: '#ff4d5a', colorNvidia: '#99dd33' },
  { key: 'memory_bw', colorAmd: '#ed1c24', colorNvidia: '#76b900' },
  { key: 'vram', colorAmd: '#ff4d5a', colorNvidia: '#99dd33' },
  { key: 'llama70b_tok_s', colorAmd: '#ed1c24', colorNvidia: '#76b900' },
  { key: 'stable_diffusion', colorAmd: '#ff4d5a', colorNvidia: '#99dd33' },
]

function App() {
  const [view, setView] = useState('all')

  const filteredConfigs = view === 'all'
    ? CHART_CONFIGS
    : view === 'compute'
      ? CHART_CONFIGS.filter(c => c.key.includes('tflops'))
      : view === 'memory'
        ? CHART_CONFIGS.filter(c => c.key === 'memory_bw' || c.key === 'vram')
        : CHART_CONFIGS.filter(c => c.key === 'llama70b_tok_s' || c.key === 'stable_diffusion')

  const stats = [
    { label: 'MI300X VRAM Advantage', value: '192 GB', cls: 'amd' },
    { label: 'H100 FP32 TFLOPS', value: '67.0', cls: 'nvidia' },
    { label: 'MI300X Memory BW', value: '5.3 TB/s', cls: 'amd' },
    { label: 'GPUs Compared', value: '6', cls: 'blue' },
  ]

  return (
    <div className="app">
      <header className="header">
        <h1>⚡ GPU Benchmark Hub</h1>
        <p className="subtitle">
          Side-by-side GPU accelerator performance — AMD Instinct MI300X, MI250X vs NVIDIA H100, H200, A100.
          Real-world ML inference, compute throughput, and memory subsystem benchmarks.
        </p>
        <div className="badge-row">
          <span className="badge rocm">🔴 ROCm 6.2</span>
          <span className="badge cuda">🟢 CUDA 12.4</span>
          <span className="badge react">⚛ React + Chart.js</span>
        </div>
      </header>

      <div className="note-banner">
        <strong>Data sources:</strong> AMD Instinct product briefs, NVIDIA datasheets, MLPerf Inference v4.0 published results,
        ServeTheHome independent benchmarks, and community ROCm workloads. All numbers reflect stock (no overclock) performance.
        Last updated: June 2026.
      </div>

      <div className="stats-row">
        {stats.map((s, i) => (
          <div key={i} className={`stat-card ${s.cls}`}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="controls">
        {[
          { key: 'all', label: 'All Benchmarks' },
          { key: 'compute', label: 'Compute (FP16/FP32)' },
          { key: 'memory', label: 'Memory & VRAM' },
          { key: 'inference', label: 'ML Inference' },
        ].map(btn => (
          <button
            key={btn.key}
            className={`control-btn ${view === btn.key ? 'active' : ''}`}
            onClick={() => setView(btn.key)}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="chart-grid">
        {filteredConfigs.map(cfg => (
          <BenchmarkChart
            key={cfg.key}
            benchmarkKey={cfg.key}
            gpus={GPU_DATA.gpus}
            benchmark={GPU_DATA.benchmarks[cfg.key]}
            colorAmd={cfg.colorAmd}
            colorNvidia={cfg.colorNvidia}
          />
        ))}
      </div>

      <div className="chart-card full-width" style={{ marginBottom: '2rem' }}>
        <h3>🏆 MLPerf Inference v4.0 — LLaMA 70B Server Scenario</h3>
        <p className="chart-subtitle">Published results, batch size 1, 8-GPU systems. Higher throughput = better.</p>
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          {GPU_DATA.mlperf.data.map((row, i) => (
            <div key={i} style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '1rem 1.5rem',
              flex: '1 1 200px',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '1.6rem',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
                color: row.gpu.includes('AMD') ? 'var(--accent-amd)' : 'var(--accent-nvidia)'
              }}>
                {row.throughput} <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>tok/s</span>
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, marginTop: '0.25rem' }}>{row.gpu}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                P99 latency: {row.p99}ms
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="footer">
        <p>
          GPU Benchmark Hub • Built by{' '}
          <a href="https://github.com/abangsmoky" target="_blank" rel="noopener noreferrer">@abangsmoky</a>
          {' '}• MIT License
        </p>
        <p style={{ marginTop: '0.3rem' }}>
          Not affiliated with AMD or NVIDIA. Benchmark data for educational purposes.
        </p>
      </footer>
    </div>
  )
}

export default App
