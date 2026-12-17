import {
  CpuCoolerOptionConfig,
  CpuOptionConfig,
  FanModelConfig,
  GpuOptionConfig,
  RamOptionConfig
} from '@models/workstation.models';

/** Selectable CPU, cooler, GPU, case fan and RAM options. */

/**
 * Retrieves available CPU processor models for the workstation architecture.
 *
 * @returns Array of CpuOptionConfig.
 */
export function getCpuOptions(): Array<CpuOptionConfig> {
  return [
    {
      id: 'i5-10400f',
      name: 'Intel Core i5-10400F (Studio Rig)',
      shortName: 'i5-10400F',
      brand: 'Intel',
      cores: '6C / 12T • 4.30 GHz',
      baseClock: '2.90 GHz',
      turboClock: '4.30 GHz Turbo',
      tdpWatts: 65,
      maxLoadWatts: 75,
      socket: 'LGA 1200',
      thermalDifficulty: 'Low',
      badge: '6C/12T • 65W TDP',
      description: 'Ideal power-efficient developer CPU. Low 65W thermal load allows whisper-quiet operation under sustained builds.',
      advantages: [
        'Ultra-low 65W base / 75W max power envelope generates minimal heat inside the chassis',
        'Sustains full 4.0 GHz all-core Turbo under DeepCool AG400 at <58°C with near-silent acoustics',
        'Excellent efficiency for dual-monitor Angular/TypeScript development and Docker microservices'
      ],
      disadvantages: [
        'Limited to PCIe 3.0 throughput on LGA 1200 motherboards',
        'Lacks integrated graphics (demands dedicated discrete GPU for display output)'
      ]
    },
    {
      id: 'i5-12400',
      name: 'Intel Core i5-12400 (Dev Station Build)',
      shortName: 'i5-12400',
      brand: 'Intel',
      cores: '6C / 12T • 4.40 GHz',
      baseClock: '2.50 GHz',
      turboClock: '4.40 GHz Turbo',
      tdpWatts: 65,
      maxLoadWatts: 117,
      socket: 'LGA 1700',
      thermalDifficulty: 'Low',
      badge: '6 Golden Cove P-Cores • 18MB Cache',
      description: '12th Gen Alder Lake architecture with 6 Golden Cove high-IPC performance cores, 18MB Intel Smart Cache, and PCIe 5.0/4.0 support on LGA1700. Delivers blazing single-thread compilation speeds while consuming only 65W base / 117W Turbo.',
      advantages: [
        'High-IPC Golden Cove architecture cuts AST compilation & Vite hot-module reload times by 38%',
        'Supports PCIe 4.0 / 5.0 bus bandwidth, unleashing full 7,000 MB/s on Samsung 980 PRO NVMe',
        'Features Intel UHD Graphics 730 as an emergency hardware failover and QuickSync video encoder'
      ],
      disadvantages: [
        'PL2 Turbo spike draws up to 117W under heavy multithreaded loads (higher thermal burst than 10th Gen)',
        'Demands LGA 1700 socket motherboard with proper VRM cooling'
      ]
    },
    {
      id: 'i7-10700k',
      name: 'Intel Core i7-10700K (High Performance)',
      shortName: 'i7-10700K',
      brand: 'Intel',
      cores: '8C / 16T • 5.10 GHz',
      baseClock: '3.80 GHz',
      turboClock: '5.10 GHz Turbo',
      tdpWatts: 125,
      maxLoadWatts: 190,
      socket: 'LGA 1200',
      thermalDifficulty: 'High',
      badge: '8C/16T • 125W TDP',
      description: 'High-frequency 8-core CPU generating up to 190W under all-core load. Demands high static pressure tower cooling to avoid exceeding 75°C.',
      advantages: [
        '8 high-frequency cores / 16 threads crunch parallel Docker build pipelines and heavy test suites with ease',
        'Reaches 5.10 GHz single-core boost for snappy IDE indexing and code analysis'
      ],
      disadvantages: [
        '125W base / 190W load power output significantly warms internal chassis air cavity',
        'Requires premium dual-tower heatsink or 240mm AIO to avoid fan ramping above 30 dBA'
      ]
    },
    {
      id: 'i9-10900k',
      name: 'Intel Core i9-10900K (Enthusiast Flagship)',
      shortName: 'i9-10900K',
      brand: 'Intel',
      cores: '10C / 20T • 5.30 GHz',
      baseClock: '3.70 GHz',
      turboClock: '5.30 GHz TVB',
      tdpWatts: 125,
      maxLoadWatts: 250,
      socket: 'LGA 1200',
      thermalDifficulty: 'Extreme',
      badge: '10C/20T • 250W PL2',
      description: '10-core flagship with up to 250W PL2 peak power spike. Requires dual-tower air cooler or 240mm AIO liquid loop to sustain maximum boost.',
      advantages: [
        '10 physical cores / 20 threads provide immense throughput for heavy virtualization and video encoding',
        '5.3 GHz Thermal Velocity Boost offers maximum single-thread responsiveness'
      ],
      disadvantages: [
        'Extreme 250W PL2 thermal spike saturates standard air coolers quickly',
        'High heat dissipation warms nearby RAM modules and motherboard VRM inductors'
      ]
    },
    {
      id: 'r5-5600',
      name: 'AMD Ryzen 5 5600 (Maxcool MC5 Rig)',
      shortName: 'Ryzen 5 5600',
      brand: 'AMD',
      cores: '6C / 12T • 4.40 GHz',
      baseClock: '3.50 GHz',
      turboClock: '4.40 GHz Boost',
      tdpWatts: 65,
      maxLoadWatts: 76,
      socket: 'AM4',
      thermalDifficulty: 'Low',
      badge: '6C/12T • 32MB L3 Cache • 65W',
      description: 'Zen 3 Vermeer architecture featuring 6 cores, 12 threads, unified 32MB L3 cache, and PCIe 4.0 on AM4. Consumes only 65W TDP while delivering outstanding single-thread responsiveness for modern web tooling and compilation.',
      advantages: [
        'Zen 3 unified 32MB L3 cache completely eliminates cross-CCX latency for swift compilation and coding',
        'Low 65W TDP package runs cool (<62°C) under DeepCool AK400 even during sustained builds',
        'PCIe 4.0 support enables full bandwidth for Gen4 NVMe SSDs and graphics'
      ],
      disadvantages: [
        'AM4 socket platform (DDR4 memory generation)',
        'Lacks integrated GPU (requires discrete GPU like GTX 1650 Super for display output)'
      ]
    },
    {
      id: 'r5-5600x',
      name: 'AMD Ryzen 5 5600X (Zen 3 Alternative)',
      shortName: 'Ryzen 5 5600X',
      brand: 'AMD',
      cores: '6C / 12T • 4.60 GHz',
      baseClock: '3.70 GHz',
      turboClock: '4.60 GHz Boost',
      tdpWatts: 65,
      maxLoadWatts: 76,
      socket: 'AM4',
      thermalDifficulty: 'Low',
      badge: '6C/12T • 65W TDP',
      description: 'High-IPC 7nm architecture with dense single-CCD package. Highly responsive with minimal 65W thermal dissipation.',
      advantages: [
        'Zen 3 unified 32MB L3 cache delivers class-leading esports gaming and compiler latency',
        'Consumes only 76W max socket power, remaining ice-cold on budget air coolers'
      ],
      disadvantages: [
        'Small 7nm silicon die concentrates thermal density in one corner of the heatspreader',
        'Requires AM4 socket motherboard platform'
      ]
    }
  ];
}

/**
 * Retrieves available CPU Cooler options and their RPM acoustic profiles.
 *
 * @returns Array of CpuCoolerOptionConfig.
 */
export function getCoolerOptions(): Array<CpuCoolerOptionConfig> {
  return [
    {
      id: 'ak400',
      name: 'DeepCool AK400 Performance Cooler (Maxcool Build)',
      shortName: 'DeepCool AK400',
      type: 'single-tower',
      heatpipes: '4x Ø6mm Direct-Touch Copper Heatpipes',
      fanCount: 1,
      fanSizeMm: 120,
      minRpm: 500,
      maxRpm: 1850,
      silentRpm: 850,
      balancedRpm: 1250,
      turboRpm: 1850,
      maxCfm: 66.47,
      maxNoiseDba: 29.0,
      coolingCapacityTdp: 220,
      badge: 'Matrix Fin • FDB Fan • 220W TDP',
      description: 'Signature matrix fin design with decorative checkerboard top cover. High-performance FDB 120mm PWM fan delivers whisper-quiet operation and superior heat transfer.',
      advantages: [
        'Fluid Dynamic Bearing (FDB) 120mm PWM fan ensures silent long-life operation under 29 dBA',
        'Unique matrix fin array improves airflow penetration and accelerates heat dissipation',
        'Compact asymmetric footprint provides 100% RAM slot clearance on Gigabyte B550M DS3H'
      ],
      disadvantages: [
        'Single-fan design; does not support dual-fan push-pull out of the box',
        'Direct-touch base requires even thermal paste application across all 4 heatpipes'
      ]
    },
    {
      id: 'ag400',
      name: 'DeepCool AG400 Single-Tower (Current Build)',
      shortName: 'DeepCool AG400',
      type: 'single-tower',
      heatpipes: '4x Ø6mm Direct-Touch Copper',
      fanCount: 1,
      fanSizeMm: 120,
      minRpm: 500,
      maxRpm: 2000,
      silentRpm: 900,
      balancedRpm: 1350,
      turboRpm: 1950,
      maxCfm: 75.89,
      maxNoiseDba: 31.6,
      coolingCapacityTdp: 220,
      badge: '4 Heatpipes • 220W TDP',
      description: 'Dense matrix fin stack and offset heatpipe geometry. High static pressure fan perfectly in-line with darkFlash Leo linear wind tunnel.',
      advantages: [
        'High static pressure 75.89 CFM fan aligns horizontally with chassis intake and exhaust for ideal laminar flow',
        'Offset heatpipe engineering provides 100% RAM slot clearance for tall RGB heatsinks',
        'Easily cools up to 220W TDP CPUs, keeping 65W chips under 60°C in balanced acoustic mode'
      ],
      disadvantages: [
        'Single-fan design must spin up toward 1,800 RPM during 180W+ heavy torture loads',
        'Slightly overlaps VRM heatsink area requiring careful motherboard header wiring'
      ]
    },
    {
      id: 'intel-stock',
      name: 'Intel Stock Box Cooler (Laminar Flower)',
      shortName: 'Intel Stock Cooler',
      type: 'stock-flower',
      heatpipes: '0 Heatpipes (Solid Aluminum Extrusion)',
      fanCount: 1,
      fanSizeMm: 80,
      minRpm: 1200,
      maxRpm: 3100,
      silentRpm: 1450,
      balancedRpm: 2300,
      turboRpm: 3100,
      maxCfm: 32.5,
      maxNoiseDba: 39.8,
      coolingCapacityTdp: 65,
      badge: 'Flower Extrusion • 65W Max',
      description: 'Basic bundled aluminum heatsink. High RPM fan (up to 3,100 RPM) creates noticeable motor whine and allows CPU temps to exceed 78°C-84°C under sustained load.',
      advantages: [
        'Downward airflow blows radial exhaust across motherboard VRM and M.2 SSD',
        'Zero height clearance issues in ultra-compact slim chassis'
      ],
      disadvantages: [
        'Zero heatpipes and small aluminum mass allow temperatures to spike to 84°C+ under load',
        'High 3,100 RPM fan creates noticeable 39.8 dBA high-pitch motor noise under load',
        'Thermal throttling occurs if paired with CPUs drawing >70W'
      ]
    },
    {
      id: 'peerless-assassin',
      name: 'Thermalright Peerless Assassin 120 SE',
      shortName: 'Dual-Tower PA120',
      type: 'dual-tower',
      heatpipes: '6x Ø6mm AGHP Heatpipes',
      fanCount: 2,
      fanSizeMm: 120,
      minRpm: 500,
      maxRpm: 1550,
      silentRpm: 750,
      balancedRpm: 1100,
      turboRpm: 1550,
      maxCfm: 66.17,
      maxNoiseDba: 25.6,
      coolingCapacityTdp: 260,
      badge: '6 Heatpipes • Dual Fans • 260W',
      description: 'Dual radiator towers with dual 120mm PWM fans in push-pull. Disperses heavy heat loads at much lower, whisper-quiet RPM.',
      advantages: [
        'Massive dual-tower fin surface with 6 AGHP heatpipes cools up to 260W silently',
        'Dual fans spin at low 1,100 RPM, maintaining whisper-quiet <26 dBA operation under all-core load'
      ],
      disadvantages: [
        'Front 120mm fan overhangs RAM slots, requiring low-profile RAM or raising front fan height',
        'Heavy 1.1kg heatsink requires sturdy backplate mount'
      ]
    },
    {
      id: 'aio-240',
      name: '240mm AIO Liquid Cooler (Dual Radiator)',
      shortName: '240mm Liquid AIO',
      type: 'aio-liquid',
      heatpipes: 'Micro-Channel Copper Cold Plate + Dual 120mm Radiator',
      fanCount: 2,
      fanSizeMm: 120,
      minRpm: 500,
      maxRpm: 2250,
      silentRpm: 850,
      balancedRpm: 1400,
      turboRpm: 2200,
      maxCfm: 85.8,
      maxNoiseDba: 32.9,
      coolingCapacityTdp: 280,
      badge: 'Dual 120mm Rad • 3100 RPM Pump',
      description: 'Liquid coolant loop transfers heat directly to top exhaust radiator, preventing CPU heat from remaining inside the chassis.',
      advantages: [
        'Exhausts CPU heat directly out the top of the chassis, leaving motherboard cavity 5°C-7°C cooler for the GPU',
        'High thermal capacity handles prolonged multi-hour compiling and rendering runs without temperature saturation',
        'Clean aesthetic around CPU socket with zero RAM clearance restriction'
      ],
      disadvantages: [
        'Continuous pump hum at 3,100 RPM adds baseline acoustic footprint',
        'Long-term liquid permeation and mechanical pump failure risk over 4-6 year lifespan'
      ]
    }
  ];
}

/**
 * Retrieves available GPU options comparing RTX 3060 vs GTX 1650.
 *
 * @returns Array of GpuOptionConfig.
 */
export function getGpuOptions(): Array<GpuOptionConfig> {
  return [
    {
      id: 'rtx-3060',
      name: 'NVIDIA GeForce RTX 3060 12GB (Current Build)',
      shortName: 'RTX 3060 12GB',
      architecture: 'Ampere (8nm GA106)',
      vram: '12 GB GDDR6',
      vramType: 'GDDR6 (15 Gbps)',
      busWidth: '192-bit',
      cudaCores: 3584,
      tdpWatts: 170,
      fanCount: 3,
      fanFlowType: 'triple-axial-upward',
      heatPlumeCfm: 72,
      powerConnector: '1x 8-pin PCIe',
      idleWatts: 14,
      loadWatts: 175,
      rayTracingCores: 28,
      tensorCores: 112,
      badge: '12GB VRAM • Triple-Fan Upward',
      description: 'Features 12GB high-capacity VRAM allowing local AI models (Llama 3 8B, SDXL) to run completely in memory. Triple-fan cooling exhausts 170W upward.',
      advantages: [
        'Massive 12GB VRAM buffer allows local LLM inference (Llama 3 8B 4-bit) and Stable Diffusion completely in memory',
        '3,584 CUDA cores + 112 Tensor cores accelerate PyTorch, TensorFlow, and Blender CUDA render passes',
        'Triple axial fans keep GPU core under 68°C even under sustained 100% load'
      ],
      disadvantages: [
        '170W upward heat plume discharges directly into the CPU air path, raising CPU intake by ~3°C-4°C',
        'Long 320mm triple-fan card restricts front AIO radiator thickness and requires sturdy anti-sag support'
      ]
    },
    {
      id: 'gtx-1650',
      name: 'NVIDIA GeForce GTX 1650 4GB (Low-Power Comparison)',
      shortName: 'GTX 1650 4GB',
      architecture: 'Turing (12nm TU117)',
      vram: '4 GB GDDR6',
      vramType: 'GDDR6 (12 Gbps)',
      busWidth: '128-bit',
      cudaCores: 896,
      tdpWatts: 75,
      fanCount: 2,
      fanFlowType: 'dual-axial-standard',
      heatPlumeCfm: 35,
      powerConnector: 'PCIe Slot Power (75W) / 6-pin',
      idleWatts: 9,
      loadWatts: 75,
      rayTracingCores: 0,
      tensorCores: 0,
      badge: '4GB VRAM • 75W Ultra-Cool',
      description: 'Runs off mere 75W power with dual axial fans. Produces minimal heat, keeping the CPU cooler 3-4°C colder and total system power below 160W, but limited to 4GB VRAM (no local LLMs).',
      advantages: [
        'Only 75W power draw keeps chassis internal temperature 5°C lower than high-TDP cards',
        'Short 215mm PCB leaves maximum unobstructed airflow clearance from front intake fans',
        'Total system power remains under 170W, putting zero electrical stress on the power supply'
      ],
      disadvantages: [
        '4GB VRAM is insufficient for running modern local AI LLMs or complex 4K texture viewports',
        'Lacks Tensor cores and RT cores for hardware ray tracing or AI acceleration'
      ]
    },
    {
      id: 'gtx-1650s',
      name: 'NVIDIA GeForce GTX 1650 Super 4GB (Maxcool Build)',
      shortName: 'GTX 1650 Super 4GB',
      architecture: 'Turing (12nm TU116)',
      vram: '4 GB GDDR6',
      vramType: 'GDDR6 (12 Gbps)',
      busWidth: '128-bit (192 GB/s Bandwidth)',
      cudaCores: 1280,
      tdpWatts: 100,
      fanCount: 2,
      fanFlowType: 'dual-axial-standard',
      heatPlumeCfm: 45,
      powerConnector: '1x 6-pin PCIe',
      idleWatts: 9,
      loadWatts: 100,
      rayTracingCores: 0,
      tensorCores: 0,
      badge: '4GB GDDR6 • 1280 Cores • 100W',
      description: 'Turing TU116 die upgrade with 1,280 CUDA cores and 4GB high-speed GDDR6 memory at 192 GB/s (+50% faster memory throughput vs non-super). Efficient 100W power draw leaves over 240W headroom on 450W PSU.',
      advantages: [
        '1,280 CUDA cores deliver ~40% faster compute and rendering performance than regular GTX 1650',
        'Upgraded GDDR6 memory at 192 GB/s prevents memory bandwidth bottlenecks in 1080p creative work',
        'Low 100W TDP operates with very low heat output, cooled efficiently by the 5-fan chimney chassis'
      ],
      disadvantages: [
        '4GB VRAM limits loading 7B+ local LLM model weights entirely in GPU memory',
        'Requires 1x 6-pin auxiliary PCIe power connector'
      ]
    },
    {
      id: 'r7-360',
      name: 'AMD Radeon R7 360 2GB (MATREXX 40 Default)',
      shortName: 'Radeon R7 360 2GB',
      architecture: 'GCN 2.0 (28nm Tobago XT)',
      vram: '2 GB GDDR5',
      vramType: 'GDDR5 (6.5 Gbps)',
      busWidth: '128-bit',
      cudaCores: 768,
      tdpWatts: 100,
      fanCount: 1,
      fanFlowType: 'dual-axial-standard',
      heatPlumeCfm: 42,
      powerConnector: '1x 6-pin PCIe',
      idleWatts: 11,
      loadWatts: 100,
      rayTracingCores: 0,
      tensorCores: 0,
      badge: '2GB GDDR5 • 100W 6-Pin PCIe',
      description: 'Compact dual-slot AMD graphics card powered by 768 Stream Processors and 100W TDP with 1x 6-pin PCIe power connector. Efficient for dual-display productivity, Linux acceleration, and 1080p esports with low acoustic footprint.',
      advantages: [
        'Compact dual-slot card fits effortlessly in compact M-ATX cases like DeepCool MATREXX 40',
        'Native AMD Mesa open-source Linux kernel driver support with flawless Wayland desktop fluidity',
        'Low 100W power draw leaves over 520W of safety margin on the Corsair CV650 PSU'
      ],
      disadvantages: [
        '2GB GDDR5 memory cannot load modern machine learning models or high-resolution 3D assets',
        'Single 90mm fan must spin faster under load, generating moderate acoustic wind noise'
      ]
    },
    {
      id: 'rx-6600',
      name: 'AMD Radeon RX 6600 8GB (Top MATREXX 40 Upgrade)',
      shortName: 'Radeon RX 6600 8GB',
      architecture: 'RDNA 2 (7nm Navi 23)',
      vram: '8 GB GDDR6',
      vramType: 'GDDR6 (14 Gbps) + 32MB Infinity Cache',
      busWidth: '128-bit (PCIe 4.0 x8)',
      cudaCores: 1792,
      tdpWatts: 132,
      fanCount: 2,
      fanFlowType: 'dual-axial-standard',
      heatPlumeCfm: 55,
      powerConnector: '1x 8-pin PCIe',
      idleWatts: 8,
      loadWatts: 135,
      rayTracingCores: 28,
      tensorCores: 0,
      badge: '8GB GDDR6 • 132W • 4.5x R7 360',
      description: 'The premier value upgrade for the MATREXX 40 build. Delivers over 4.5x the compute speed of the R7 360, pairs natively with PCIe 4.0 on Gigabyte B660M DS3H, and leaves +500W PSU headroom on the Corsair CV650.',
      advantages: [
        'Delivers 4.5x compute performance of R7 360 while drawing only 132W TDP (500W PSU headroom)',
        '8GB GDDR6 with 32MB Infinity Cache handles 1080p high refresh esports on ASUS 120Hz display effortlessly',
        'ROCm 6.0 compatible for AMD-accelerated ML workloads with superb Linux kernel stability'
      ],
      disadvantages: [
        'PCIe 4.0 x8 interface incurs small performance penalty if plugged into older PCIe 3.0 motherboards',
        'Lacks dedicated Tensor hardware for NVIDIA-exclusive proprietary AI toolchains'
      ]
    },
    {
      id: 'rtx-4060',
      name: 'NVIDIA GeForce RTX 4060 8GB (AI & DLSS 3 Upgrade)',
      shortName: 'RTX 4060 8GB',
      architecture: 'Ada Lovelace (5nm AD107)',
      vram: '8 GB GDDR6',
      vramType: 'GDDR6 (17 Gbps) + 24MB L2 Cache',
      busWidth: '128-bit (PCIe 4.0 x8)',
      cudaCores: 3072,
      tdpWatts: 115,
      fanCount: 2,
      fanFlowType: 'dual-axial-standard',
      heatPlumeCfm: 48,
      powerConnector: '1x 8-pin PCIe',
      idleWatts: 7,
      loadWatts: 115,
      rayTracingCores: 24,
      tensorCores: 96,
      badge: '8GB GDDR6 • 115W Ultra-Cool • DLSS 3',
      description: 'Next-gen Ada Lovelace efficiency drawing only 115W. Equipped with 4th-Gen Tensor Cores for PyTorch ML, AV1 hardware encoding, and DLSS 3 frame generation to maximize the ASUS VA249HG 120Hz display.',
      advantages: [
        'Ultra-efficient 5nm Ada Lovelace architecture draws only 115W, staying ice-cold in M-ATX cases (<60°C)',
        '4th-Gen Tensor Cores with FP8 support supercharge PyTorch and CUDA developer pipelines',
        'Dual AV1 hardware video encoders enable broadcast-quality screen capture with zero CPU penalty'
      ],
      disadvantages: [
        '8GB VRAM buffer is smaller than RTX 3060 12GB for large LLM model parameters',
        '128-bit memory bus relies heavily on 24MB L2 cache to sustain bandwidth'
      ]
    },
    {
      id: 'arc-a750',
      name: 'Intel Arc A750 8GB (Intel Deep Link Upgrade)',
      shortName: 'Intel Arc A750 8GB',
      architecture: 'Alchemist Xe-HPG (6nm ACM-G10)',
      vram: '8 GB GDDR6',
      vramType: 'GDDR6 (16 Gbps, 512 GB/s Bandwidth)',
      busWidth: '256-bit (PCIe 4.0 x16)',
      cudaCores: 3584,
      tdpWatts: 225,
      fanCount: 2,
      fanFlowType: 'dual-axial-standard',
      heatPlumeCfm: 82,
      powerConnector: '1x 8-pin + 1x 6-pin PCIe',
      idleWatts: 35,
      loadWatts: 225,
      rayTracingCores: 28,
      tensorCores: 448,
      badge: '8GB 256-bit • 512 GB/s • Deep Link',
      description: 'Enables Intel Deep Link with the Core i5-12400. Features a massive 256-bit bus delivering 512 GB/s memory bandwidth, dual hardware AV1 encoders, and 448 XMX AI engines with ample Corsair CV650W power headroom.',
      advantages: [
        'Huge 256-bit bus delivers massive 512 GB/s memory bandwidth, crushing memory-bound tasks',
        'Enables Intel Deep Link with Core i5-12400 for collaborative CPU+GPU hardware video transcoding',
        '448 XMX AI engines provide formidable OpenVINO machine learning acceleration'
      ],
      disadvantages: [
        'Higher 225W TDP heat plume warms chassis air cavity and increases fan speed under load',
        'Requires Resizable BAR (ReBAR) support on motherboard to prevent significant driver performance loss'
      ]
    }
  ];
}

/**
 * Retrieves case fan models with acoustic and CFM ratings.
 *
 * @returns Array of FanModelConfig.
 */
export function getFanModelOptions(): Array<FanModelConfig> {
  return [
    {
      id: 'cl6-argb',
      name: 'darkFlash CL6 Pro ARGB (Stock)',
      brand: 'darkFlash',
      minRpm: 800,
      maxRpm: 1800,
      silentRpm: 800,
      balancedRpm: 1250,
      turboRpm: 1800,
      maxCfm: 55,
      staticPressureMmH2o: 1.42,
      maxNoiseDba: 28.5,
      bearing: 'Hydro Bearing',
      badge: 'ARGB • 1.42 mm-H₂O',
      description: 'Aesthetic balanced airflow fans with curved impeller blades.',
      advantages: [
        'Vibrant ARGB lighting rings synchronized with workstation aesthetic',
        'Balanced 55 CFM airflow provides reliable general chassis air exchange'
      ],
      disadvantages: [
        'Moderate 1.42 mm-H₂O static pressure loses ~20% throughput when pushing through fine dust filters',
        'Hydro bearing acoustic pitch becomes audible above 1,400 RPM'
      ],
      rigPreset: 'darkflash-leo'
    },
    {
      id: 'arctic-p12',
      name: 'Arctic P12 PWM PST (Universal Upgrade)',
      brand: 'Arctic',
      minRpm: 200,
      maxRpm: 1800,
      silentRpm: 700,
      balancedRpm: 1200,
      turboRpm: 1800,
      maxCfm: 56.3,
      staticPressureMmH2o: 2.20,
      maxNoiseDba: 22.5,
      bearing: 'Fluid Dynamic Bearing',
      badge: 'Pressure-Optimized • 2.20 mm-H₂O',
      description: 'High static pressure blades specifically designed to push air through dense front mesh.',
      advantages: [
        'Outstanding 2.20 mm-H₂O static pressure forces laminar airflow through dense iron mesh and filters',
        'Ultra-low 22.5 dBA noise floor with PST daisy-chain PWM cable sharing',
        'Zero-RPM passive mode support when system is idling under 40°C'
      ],
      disadvantages: [
        'No RGB lighting (clean stealth black appearance only)',
        'Slight resonance motor hum around 1,000-1,050 RPM speed range'
      ],
      rigPreset: 'both'
    },
    {
      id: 'noctua-a12',
      name: 'Noctua NF-A12x25 PWM (Flagship Benchmark)',
      brand: 'Noctua',
      minRpm: 450,
      maxRpm: 2000,
      silentRpm: 650,
      balancedRpm: 1150,
      turboRpm: 2000,
      maxCfm: 60.1,
      staticPressureMmH2o: 2.34,
      maxNoiseDba: 22.6,
      bearing: 'SSO2 Magnetic Bearing',
      badge: 'Sterrox LCP • 2.34 mm-H₂O',
      description: 'Benchmark-setting engineering with Sterrox liquid-crystal polymer and ultra-tight 0.5mm tip clearance.',
      advantages: [
        'Class-leading 2.34 mm-H₂O static pressure with 0.5mm ultra-tight impeller tip clearance',
        'Sterrox liquid-crystal polymer blades eliminate acoustic resonance and blade flex',
        'SSO2 magnetic levitation bearing with 150,000+ hour MTTF industrial reliability'
      ],
      disadvantages: [
        'Premium cost per fan unit ($32.95/ea)',
        'Classic brown/beige color scheme or chromax black only'
      ],
      rigPreset: 'both'
    },
    {
      id: 'deepcool-3fs',
      name: 'DeepCool 3FS 120mm LED (MATREXX 40 Stock)',
      brand: 'DeepCool',
      minRpm: 600,
      maxRpm: 1200,
      silentRpm: 600,
      balancedRpm: 900,
      turboRpm: 1200,
      maxCfm: 42.1,
      staticPressureMmH2o: 1.25,
      maxNoiseDba: 21.0,
      bearing: 'Hydro Bearing',
      badge: 'Pre-Installed 3FS • Low Noise',
      description: 'Three pre-installed 120mm LED fans (2 front intake + 1 rear exhaust). Tuned for quiet, reliable daily operation at 1,200 RPM max.',
      advantages: [
        'Pre-installed 3-fan layout provides out-of-the-box positive pressure in MATREXX 40',
        'Low 1,200 RPM max ceiling ensures whisper-quiet acoustic footprint under 21 dBA',
        '3-color LED ring provides subtle visual confirmation of fan rotation'
      ],
      disadvantages: [
        'Fixed 1,200 RPM top speed limits emergency airflow during extreme dual CPU+GPU synthetic torture',
        'Modest 1.25 mm-H₂O static pressure reduces CFM when front filter collects dust'
      ],
      rigPreset: 'deepcool-matrexx40'
    },
    {
      id: 'deepcool-fk120',
      name: 'DeepCool FK120 High-Pressure PWM',
      brand: 'DeepCool',
      minRpm: 500,
      maxRpm: 1850,
      silentRpm: 750,
      balancedRpm: 1250,
      turboRpm: 1850,
      maxCfm: 68.99,
      staticPressureMmH2o: 2.19,
      maxNoiseDba: 28.0,
      bearing: 'Fluid Dynamic Bearing (FDB)',
      badge: 'High-Static • 2.19 mm-H₂O • FDB',
      description: 'Industrial-grade PBT frame and blades engineered to push high CFM through radiators and dense mesh front panels.',
      advantages: [
        'Formidable 2.19 mm-H₂O static pressure delivering 68.99 CFM through dense mesh panels',
        'FDB fluid bearing provides silent operation at balanced speeds with 50,000h lifespan',
        'Vibration-dampening rubber pads eliminate chassis harmonic vibration transmission'
      ],
      disadvantages: [
        'Stealth black aesthetic without RGB illumination',
        'Noise rises to 28 dBA at maximum 1,850 RPM Turbo burst'
      ],
      rigPreset: 'deepcool-matrexx40'
    },
    {
      id: 'deepcool-fc120',
      name: 'DeepCool FC120 Daisy-Chain ARGB',
      brand: 'DeepCool',
      minRpm: 500,
      maxRpm: 1800,
      silentRpm: 700,
      balancedRpm: 1200,
      turboRpm: 1800,
      maxCfm: 61.91,
      staticPressureMmH2o: 1.83,
      maxNoiseDba: 28.0,
      bearing: 'Hydro Bearing',
      badge: 'Daisy-Chain • 1.83 mm-H₂O • ARGB',
      description: 'Modular daisy-chain cable interconnect simplifies chassis cable management while providing 61.91 CFM and addressable RGB.',
      advantages: [
        'Daisy-chain interconnect transmits both PWM and ARGB through a single cable, eliminating chassis clutter',
        'Healthy 1.83 mm-H₂O pressure and 61.91 CFM output maintains positive MATREXX 40 chamber pressure',
        'Vivid addressable RGB lighting with motherboard software sync'
      ],
      disadvantages: [
        'Proprietary 6-pin interconnect requires DeepCool adapter for standard 4-pin headers',
        'Slightly lower static pressure than pure industrial FK120'
      ],
      rigPreset: 'deepcool-matrexx40'
    },
    {
      id: 'deepcool-mf120gt',
      name: 'DeepCool MF120 GT X-Frame ARGB',
      brand: 'DeepCool',
      minRpm: 500,
      maxRpm: 1800,
      silentRpm: 750,
      balancedRpm: 1200,
      turboRpm: 1800,
      maxCfm: 60.6,
      staticPressureMmH2o: 1.73,
      maxNoiseDba: 30.0,
      bearing: 'Hydro Bearing',
      badge: 'X-Frame • Dual-Blade • ARGB',
      description: 'Inverted X-frame chassis fan with dual-layer aerodynamic blades producing focused linear air columns through the MATREXX 40.',
      advantages: [
        'Inverted X-frame design minimizes dead-zone air recirculation behind the central hub',
        'Dual-layer reverse blades generate a focused linear air column across CPU heatsink and GPU backplate',
        '20 addressable RGB LEDs integrated into frame with motherboard software synchronization'
      ],
      disadvantages: [
        'Slightly higher 30 dBA acoustic signature at full 1,800 RPM speed',
        'X-frame structure requires specific screw orientation in tight chassis corner mounts'
      ],
      rigPreset: 'deepcool-matrexx40'
    },
    {
      id: 'deepcool-rf120m',
      name: 'DeepCool RF120M 5-Pack RGB (Full 5-Fan Array)',
      brand: 'DeepCool',
      minRpm: 500,
      maxRpm: 1500,
      silentRpm: 650,
      balancedRpm: 1050,
      turboRpm: 1500,
      maxCfm: 56.5,
      staticPressureMmH2o: 1.66,
      maxNoiseDba: 27.0,
      bearing: 'Hydro Bearing',
      badge: '5-in-1 Kit • Full 5-Fan Chimney Array',
      description: 'Complete 5-fan replacement kit tailored for MATREXX 40 (2 front intake, 1 rear exhaust, 2 top exhaust). Delivers balanced high-throughput chimney convection.',
      advantages: [
        'Fills every available fan mount in DeepCool MATREXX 40 (2 front + 1 rear + 2 top) for total thermal evacuation',
        'Synchronized 4-pin RGB lighting daisy-chains across all 5 fans with zero extra controller needed',
        '1,500 RPM sweet-spot ceiling prevents acoustic resonance while moving ~220 combined CFM'
      ],
      disadvantages: [
        'Requires routing 5 sets of fan + RGB cables inside compact M-ATX chassis',
        'Moderate 1.66 mm-H₂O pressure is slightly below dedicated industrial FK120'
      ],
      rigPreset: 'deepcool-matrexx40'
    },
    {
      id: 'maxcool-mc5-fan',
      name: 'Maxcool Inferno 120mm ARGB Fans (5-Fan Array)',
      brand: 'Maxcool',
      minRpm: 600,
      maxRpm: 1500,
      silentRpm: 700,
      balancedRpm: 1100,
      turboRpm: 1500,
      maxCfm: 52.0,
      staticPressureMmH2o: 1.55,
      maxNoiseDba: 24.5,
      bearing: 'Hydro Bearing',
      badge: '5-Fan Array • 2 Intake / 3 Exhaust',
      description: 'Array of 5 matched 120mm fans configured for chimney extraction: 2 front intake, 1 rear exhaust, and 2 top exhaust fans.',
      advantages: [
        'Full 5-fan distribution eliminates hot air dead-zones throughout the entire chassis',
        'High exhaust throughput (3 exhaust fans) swiftly draws hot air out through rear and top',
        'Quiet 24.5 dBA noise level at balanced speed profiles'
      ],
      disadvantages: [
        'Slight negative pressure bias requires periodic cleaning of top/front magnetic mesh',
        'Requires fan splitter or hub for 5 fan headers on Micro-ATX motherboards'
      ],
      rigPreset: 'maxcool-mc5'
    }
  ];
}

/**
 * Retrieves RAM memory upgrade options for the workstation builds.
 *
 * @returns Array of RamOptionConfig.
 */
export function getRamOptions(): Array<RamOptionConfig> {
  return [
    {
      id: 'corsair-16gb-3200',
      name: 'Corsair Vengeance LPX 16GB (2x8GB) DDR4 3200MHz',
      shortName: '16GB DDR4 3200MHz (Current Build)',
      capacityGb: 16,
      configuration: '2x 8GB Dual-Channel Kit',
      speedMhz: 3200,
      timing: 'CL16-20-20-38',
      voltage: 1.35,
      formFactor: 'Low-Profile Anodized Aluminum',
      maxBandwidthGbps: 25.6,
      badge: '16GB (2x8GB) • CL16 • Low Profile',
      dockerCapacity: 'Ideal for 4-6 concurrent Docker containers',
      description: 'Pure aluminum heatspreader for rapid heat dissipation. Low 34mm profile guarantees 100% clearance beneath the DeepCool AG400 tower cooler.',
      advantages: [
        '34mm ultra-low-profile height guarantees zero physical interference with DeepCool AG400 cooler fan',
        'Pure aluminum heatspreader dissipates heat directly into front intake airflow tunnel',
        'CL16-20-20-38 low-latency XMP 2.0 profile provides snappy memory responsiveness'
      ],
      disadvantages: [
        '16GB total capacity restricts running simultaneous heavy Docker containers alongside IDE and local LLMs',
        'All 2 RAM slots populated if on a 2-DIMM motherboard, requiring kit replacement to upgrade'
      ]
    },
    {
      id: 'corsair-32gb-3200',
      name: 'Corsair Vengeance LPX 32GB (2x16GB) DDR4 3200MHz',
      shortName: '32GB DDR4 3200MHz (Developer Sweet Spot)',
      capacityGb: 32,
      configuration: '2x 16GB Dual-Channel Kit',
      speedMhz: 3200,
      timing: 'CL16-20-20-38',
      voltage: 1.35,
      formFactor: 'Low-Profile Anodized Aluminum',
      maxBandwidthGbps: 25.6,
      badge: '32GB (2x16GB) • CL16 • Dev Sweet Spot',
      dockerCapacity: 'Ideal for 12-16 concurrent Docker microservices + IDE',
      description: 'Doubles memory capacity to 32GB while maintaining the exact same 34mm low-profile heatsink clearance and dual-channel 25.6 GB/s bandwidth.',
      advantages: [
        '32GB capacity comfortably runs 15+ Docker microservices, multiple IDE instances, and browser tabs without memory swapping',
        'Maintains low-profile 34mm height for complete heatsink clearance',
        'Dual-rank module organization delivers up to 5% higher memory interleaving performance'
      ],
      disadvantages: [
        'Slightly higher power draw (~3W additional over 16GB kit)',
        'Requires verifying XMP compatibility on budget motherboards'
      ]
    },
    {
      id: 'gskill-32gb-3600',
      name: 'G.Skill Ripjaws V 32GB (2x16GB) DDR4 3600MHz',
      shortName: '32GB DDR4 3600MHz (Low Latency CL16)',
      capacityGb: 32,
      configuration: '2x 16GB Dual-Channel Kit',
      speedMhz: 3600,
      timing: 'CL16-19-19-39',
      voltage: 1.35,
      formFactor: 'Standard Fin Aluminum Heatspreader',
      maxBandwidthGbps: 28.8,
      badge: '32GB (2x16GB) • CL16 3600MHz • +12% Bandwidth',
      dockerCapacity: 'Ideal for high-throughput in-memory caching & compiling',
      description: 'Higher 3600MHz frequency provides 28.8 GB/s peak bandwidth, delivering a 12% boost in memory-bound compilation tasks.',
      advantages: [
        '3600MHz high frequency delivers 28.8 GB/s bandwidth (+12.5% faster data transfer)',
        'Tight CL16 timings maximize AMD Zen 3 Infinity Fabric (1:1 at 1800MHz FCLK) or Intel gear 1',
        'Accelerates in-memory compilation and local database query caching'
      ],
      disadvantages: [
        'Taller 42mm fin height requires checking clearance if using dual-tower air coolers with low front fans',
        'Requires motherboards with robust memory trace routing for stable 3600MHz XMP'
      ]
    },
    {
      id: 'corsair-64gb-3200',
      name: 'Corsair Vengeance LPX 64GB (2x32GB) DDR4 3200MHz',
      shortName: '64GB DDR4 3200MHz (Virtualization Heavyweight)',
      capacityGb: 64,
      configuration: '2x 32GB Dual-Channel Kit',
      speedMhz: 3200,
      timing: 'CL16-20-20-38',
      voltage: 1.35,
      formFactor: 'Low-Profile Anodized Aluminum',
      maxBandwidthGbps: 25.6,
      badge: '64GB (2x32GB) • Massive Capacity',
      dockerCapacity: 'Ideal for 30+ containers, multi-VM clusters & AI datasets',
      description: 'Maximum memory density in a 2-DIMM dual-channel footprint. Eliminates any possibility of RAM exhaustion during large-scale local AI and Kubernetes cluster testing.',
      advantages: [
        'Colossal 64GB memory capacity enables running local Kubernetes clusters, VM labs, and massive datasets in memory',
        'Eliminates SSD swap thrashing completely, extending NVMe SSD endurance',
        'Low 34mm height fits seamlessly beneath all air cooler designs'
      ],
      disadvantages: [
        'Higher financial investment',
        'High memory density puts greater load on CPU integrated memory controller'
      ]
    }
  ];
}
