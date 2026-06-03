# ⚡ GPU Benchmark Hub

**Interactive GPU accelerator performance comparison — AMD Instinct vs NVIDIA datacenter GPUs.**

A React + Chart.js dashboard for visualizing and comparing GPU compute, memory bandwidth, and ML inference benchmarks across the latest AMD and NVIDIA accelerators.

![GPU Benchmark Hub Screenshot](docs/screenshot-dashboard.png)

---

## Features

- 📊 **Six benchmark categories** — FP32, FP16/FP8 compute, memory bandwidth, VRAM capacity, LLaMA 70B inference, and Stable Diffusion XL throughput
- 🔴 **AMD Instinct coverage** — MI300X (CDNA 3) and MI250X (CDNA 2) with ROCm 6.2
- 🟢 **NVIDIA coverage** — H100 SXM, H200, and A100 SXM with CUDA 12.4
- 🏆 **MLPerf v4.0 results** — Published inference benchmarks for LLaMA 70B server scenario
- 🎛️ **Filter views** — Switch between All, Compute, Memory, and ML Inference categories
- 🌙 **Dark theme** — Developer-friendly dark UI with AMD red and NVIDIA green accent colors
- 📱 **Responsive** — Works on desktop and mobile

---

## Screenshots

### Dashboard Overview
![Dashboard](docs/screenshot-dashboard.png)

### Compute Benchmarks
![Compute](docs/screenshot-compute.png)

### Memory Comparison
![Memory](docs/screenshot-memory.png)

> **Note:** Run the dev server and take screenshots to replace these placeholders.

---

## Quick Start

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Installation

```bash
git clone https://github.com/abangsmoky/gpu-benchmark-hub.git
cd gpu-benchmark-hub
npm install
```

### Development

```bash
npm run dev
```

Opens at [http://localhost:5173](http://localhost:5173) with hot module replacement.

### Production Build

```bash
npm run build
npm run preview
```

The `dist/` folder contains the optimized static build ready for deployment.

---

## Project Structure

```
gpu-benchmark-hub/
├── index.html                  # Vite entry point
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration
├── README.md                   # This file
├── public/
│   └── gpu.svg                 # Favicon
└── src/
    ├── main.jsx                # React entry
    ├── index.css               # Global styles (dark theme)
    ├── App.jsx                 # Main app with data & layout
    └── components/
        └── BenchmarkChart.jsx  # Reusable Chart.js bar chart component
```

---

## Benchmark Data Sources

All benchmark numbers are derived from publicly available data:

| Source | GPUs | Data |
|--------|------|------|
| AMD Instinct MI300X Product Brief | MI300X | FP32/FP16 TFLOPS, memory bandwidth |
| NVIDIA H100 Datasheet | H100, A100 | Compute specs, memory bandwidth |
| MLPerf Inference v4.0 | MI300X, H100, H200, MI250X | LLaMA 70B server scenario |
| ServeTheHome Independent Tests | All | Real-world inference throughput |
| ROCm Community Benchmarks | AMD GPUs | Stable Diffusion, LLM inference |

> **Disclaimer:** Numbers reflect stock performance without overclocking or vendor-specific optimizations. Actual results vary by system configuration, cooling, and driver version.

---

## Adding Your Own Benchmarks

Edit `src/App.jsx` and modify the `GPU_DATA` object:

```js
const GPU_DATA = {
  gpus: [
    { name: 'Your GPU', vendor: 'amd', vram: '128 GB HBM3', tdp: '400W', arch: 'CDNA 3', rocm: 'ROCm 6.2' },
    // ...
  ],
  benchmarks: {
    your_metric: {
      label: 'Your Benchmark Name',
      unit: 'score',
      values: [100, 85, 70], // One value per GPU
    },
  },
}
```

Then add a chart config entry to `CHART_CONFIGS` and update the filter logic as needed.

---

## Tech Stack

- **React 18** — UI framework
- **Chart.js 4** — Visualization library
- **react-chartjs-2** — React wrapper for Chart.js
- **Vite 5** — Build tool and dev server

---

## ROCm Setup (for running on AMD GPUs)

If you want to test this dashboard on an AMD GPU system with ROCm:

```bash
# Check ROCm installation
rocm-smi

# Verify GPU detection
rocminfo | grep "Marketing Name"

# Run the dashboard
npm run dev
```

The dashboard itself runs in a browser and doesn't require GPU access, but you can integrate real-time ROCm metrics using `rocm-smi --showuse` and the `rocm_smi_lib` JSON output.

---

## Deployment

### Vercel

```bash
npm i -g vercel
vercel --prod
```

### Netlify

```bash
npm run build
# Drag & drop dist/ to Netlify
```

### GitHub Pages

Add to `vite.config.js`:

```js
export default defineConfig({
  base: '/gpu-benchmark-hub/',
  // ...
})
```

Then build and push `dist/` to the `gh-pages` branch.

---

## License

MIT © [abangsmoky](https://github.com/abangsmoky)

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-benchmark`)
3. Commit your changes (`git commit -m 'Add new GPU benchmark data'`)
4. Push to the branch (`git push origin feature/new-benchmark`)
5. Open a Pull Request

Please include sources for any new benchmark data you add.
