import {
  PowerDistributionItem,
  ThermalStressPoint,
  WorkstationBenchmarkItem
} from '@models/workstation.models';

/** Benchmark results, thermal stress points and power distribution. */

/**
 * Retrieves verified developer, AI inference, and synthetic benchmarks for the workstation.
 *
 * @returns Array of WorkstationBenchmarkItem.
 */
export function getWorkstationBenchmarks(): Array<WorkstationBenchmarkItem> {
  return [
    {
      id: 'bench-angular-build',
      category: 'development',
      categoryLabel: 'Development & Build',
      title: 'Angular 17 Production Bundle Build',
      metric: '14.2s',
      label: 'Production Build Time',
      baselineComparison: '2.8x faster than mobile i7 quad-core',
      hardwareUsed: 'Intel i5-10400F (12 Threads) • 32GB RAM • NVMe SSD',
      description: 'Complete Ahead-of-Time (AOT) compilation, tree shaking, ESBuild bundling, and SCSS minification for large enterprise frontend suites.',
      percentage: 88,
      icon: 'fa-cubes',
      status: 'exceptional',
      specsPill: 'Multi-Threaded Node.js'
    },
    {
      id: 'bench-rust-cargo',
      category: 'development',
      categoryLabel: 'Development & Build',
      title: 'Rust Monorepo Cargo Clean & Build',
      metric: '28.4s',
      label: 'Clean Compile Duration',
      baselineComparison: '3.1x faster than typical 4-core laptop',
      hardwareUsed: '12 Logical Cores • Samsung 980 Pro NVMe PCIe 4.0',
      description: 'Compiling 65+ crates concurrently with rustc using 12 threads with continuous high RAM buffer cache in 32GB dual-channel memory.',
      percentage: 84,
      icon: 'fa-gears',
      status: 'great',
      specsPill: 'High Disk I/O & Memory Bandwidth'
    },
    {
      id: 'bench-nextjs-ssr',
      category: 'development',
      categoryLabel: 'Development & Build',
      title: 'Next.js 14 App Router Full Compile',
      metric: '11.8s',
      label: 'SSR Static Generation Time',
      baselineComparison: '2.6x faster than standard ultrabook',
      hardwareUsed: 'i5-10400F @ 4.3 GHz Turbo • 32GB DDR4',
      description: 'Static prerendering and React Server Component compilation across 40+ dynamic routes with SWC native compilation.',
      percentage: 90,
      icon: 'fa-bolt',
      status: 'exceptional',
      specsPill: 'SWC Native Multi-core'
    },
    {
      id: 'bench-llama3',
      category: 'ai-inference',
      categoryLabel: 'Local AI & Inference',
      title: 'Llama 3 8B (Q4_K_M) Local Inference',
      metric: '18.4 tok/s',
      label: 'Generation Speed (Ollama / vLLM)',
      baselineComparison: 'Completely offloaded into 12GB VRAM',
      hardwareUsed: 'RTX 3060 12GB GDDR6 (3,584 CUDA Cores)',
      description: 'Full model weights fit in the dedicated 12 GB high-speed GDDR6 frame buffer with zero system RAM fallback latency.',
      percentage: 92,
      icon: 'fa-brain',
      status: 'exceptional',
      specsPill: '12GB VRAM Zero Offload'
    },
    {
      id: 'bench-sdxl',
      category: 'ai-inference',
      categoryLabel: 'Local AI & Inference',
      title: 'Stable Diffusion XL (1024x1024, 30 Steps)',
      metric: '2.4s / step',
      label: 'DPM++ 2M Karras Latency',
      baselineComparison: 'CUDA Tensor Core Acceleration',
      hardwareUsed: 'RTX 3060 12GB • TensorRT Optimization',
      description: 'High-resolution generative image synthesis utilizing FP16 mixed-precision and xFormers attention slicing.',
      percentage: 82,
      icon: 'fa-wand-magic-sparkles',
      status: 'great',
      specsPill: 'FP16 Tensor Cores'
    },
    {
      id: 'bench-cinebench',
      category: 'synthetic',
      categoryLabel: 'Synthetic Compute',
      title: 'Cinebench R23 Multi-Core Benchmark',
      metric: '8,020 pts',
      label: 'Sustained Multi-Core Score',
      baselineComparison: 'Max Temp 63°C with DeepCool AG400 Cooler',
      hardwareUsed: '6 Cores / 12 Threads @ 4.0 GHz All-Core',
      description: '10-minute continuous thermal saturation test; zero thermal throttling with darkFlash Leo straight-line airflow tunnel.',
      percentage: 85,
      icon: 'fa-microchip',
      status: 'optimal',
      specsPill: 'Zero Throttling @ 63°C'
    },
    {
      id: 'bench-cinebench-single',
      category: 'synthetic',
      categoryLabel: 'Synthetic Compute',
      title: 'Cinebench R23 Single-Core Benchmark',
      metric: '1,150 pts',
      label: 'Peak Single-Core Score',
      baselineComparison: '4.30 GHz Max Turbo Clock sustained',
      hardwareUsed: 'Single Core Boost • 14nm Comet Lake',
      description: 'Measures responsive single-threaded JavaScript execution, IDE syntax indexing, and UI thread responsiveness.',
      percentage: 80,
      icon: 'fa-gauge-high',
      status: 'great',
      specsPill: '4.30 GHz Turbo'
    },
    {
      id: 'bench-blender',
      category: 'rendering',
      categoryLabel: '3D Rendering & GPU Compute',
      title: 'Blender 4.0 Classroom Scene Render',
      metric: '58 seconds',
      label: 'OptiX Ray Tracing Render Time',
      baselineComparison: '5.4x faster than CPU-only render',
      hardwareUsed: 'RTX 3060 2nd Gen RT Cores + OptiX Denoiser',
      description: 'Hardware-accelerated BVH ray traversal with hardware ray tracing cores and AI-accelerated spatial denoising.',
      percentage: 87,
      icon: 'fa-cube',
      status: 'exceptional',
      specsPill: 'OptiX RT Cores'
    },
    {
      id: 'bench-timespy',
      category: 'rendering',
      categoryLabel: '3D Rendering & GPU Compute',
      title: '3DMark Time Spy DirectX 12 Graphics',
      metric: '8,650 pts',
      label: 'DirectX 12 Graphics Score',
      baselineComparison: 'GPU Temp stable @ 68°C under 180W load',
      hardwareUsed: 'RTX 3060 Triple-Fan Upward Discharge',
      description: 'Heavy DirectX 12 asynchronous compute pipeline test with 180W peak board power dissipation.',
      percentage: 83,
      icon: 'fa-gamepad',
      status: 'great',
      specsPill: 'Triple-Fan Airflow Discharge'
    }
  ];
}

/**
 * Retrieves thermal stress testing points across operating workloads.
 *
 * @returns Array of ThermalStressPoint.
 */
export function getThermalStressPoints(): Array<ThermalStressPoint> {
  return [
    {
      workload: 'Cold Boot / Idle Desktop',
      state: 'idle',
      cpuTemp: 34,
      gpuTemp: 37,
      vrmTemp: 38,
      fanRpm: 800,
      noiseDb: 22,
      powerDrawWatts: 55,
      behaviorNote: '0dB GPU fan stop engaged. 3 front fans provide quiet ambient positive pressure cooling.'
    },
    {
      workload: 'Full-Stack Development (VS Code + Docker + Browser)',
      state: 'coding',
      cpuTemp: 44,
      gpuTemp: 41,
      vrmTemp: 46,
      fanRpm: 1050,
      noiseDb: 25,
      powerDrawWatts: 95,
      behaviorNote: 'Quiet whisper operation. AG400 fan runs at low 900 RPM while CPU stays well below 50°C.'
    },
    {
      workload: 'Sustained Multi-Core Code Compilation / Rendering',
      state: 'compiling',
      cpuTemp: 63,
      gpuTemp: 52,
      vrmTemp: 55,
      fanRpm: 1350,
      noiseDb: 31,
      powerDrawWatts: 165,
      behaviorNote: 'Linear wind tunnel pulls cold air from front hex mesh through AG400 fin stack directly out rear.'
    },
    {
      workload: '100% Combined Torture Load (Prime95 + FurMark)',
      state: 'torture',
      cpuTemp: 68,
      gpuTemp: 69,
      vrmTemp: 64,
      fanRpm: 1650,
      noiseDb: 38,
      powerDrawWatts: 285,
      behaviorNote: 'Maximum thermal saturation. Triple-fan GPU pumps heat upward, exhausted cleanly through rear and top.'
    }
  ];
}

/**
 * Retrieves power supply load distribution breakdown across hardware rails.
 *
 * @returns Array of PowerDistributionItem.
 */
export function getPowerDistribution(): Array<PowerDistributionItem> {
  return [
    {
      rail: '+12V Rail 1',
      component: 'NVIDIA RTX 3060 12GB (Triple-Fan)',
      idleWatts: 14,
      loadWatts: 175,
      maxWatts: 185,
      efficiencyRating: 'Direct 8-pin PCIe dedicated cable'
    },
    {
      rail: '+12V Rail 2',
      component: 'Intel Core i5-10400F CPU (LGA 1200)',
      idleWatts: 15,
      loadWatts: 65,
      maxWatts: 85,
      efficiencyRating: '8-pin EPS 12V Solid Pin Delivery'
    },
    {
      rail: '+12V & +5V',
      component: 'Motherboard VRM, Chipset & 32GB RAM',
      idleWatts: 12,
      loadWatts: 28,
      maxWatts: 35,
      efficiencyRating: '24-pin ATX & Solid Polymer Capacitors'
    },
    {
      rail: '+3.3V & +5V',
      component: 'Samsung NVMe SSD + SATA SSD + HDD',
      idleWatts: 6,
      loadWatts: 16,
      maxWatts: 22,
      efficiencyRating: 'Isolated power rails with surge protection'
    },
    {
      rail: '+12V Fan Headers',
      component: '4x darkFlash CL6 ARGB + AG400 PWM Fan',
      idleWatts: 8,
      loadWatts: 18,
      maxWatts: 24,
      efficiencyRating: 'PWM speed regulated for minimal phantom draw'
    }
  ];
}
