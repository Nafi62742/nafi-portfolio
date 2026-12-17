import {
  PcRigPresetId,
  SystemVitalsSummary,
  WorkstationComponentSpec
} from '@models/workstation.models';

/** Per-rig hardware specification sheets and system vitals. */

/**
 * Retrieves the detailed hardware specifications for the user's build.
 *
 * @param rigId - Active rig preset ID
 * @returns Array of WorkstationComponentSpec representing all build components.
 */
export function getWorkstationSpecs(rigId: PcRigPresetId): Array<WorkstationComponentSpec> {
  if (rigId === 'maxcool-mc5') {
    return [
      {
        name: 'Processor (CPU)',
        category: 'cpu',
        model: 'AMD Ryzen 5 5600',
        brand: 'AMD',
        icon: 'fa-microchip',
        badge: '6C / 12T • 4.40 GHz Boost',
        accentColor: '#f97316',
        details: [
          { label: 'Architecture', value: 'Zen 3 (Vermeer 7nm TSMC)' },
          { label: 'Cores / Threads', value: '6 Cores / 12 Threads' },
          { label: 'Base Clock', value: '3.50 GHz' },
          { label: 'Max Boost Clock', value: '4.40 GHz' },
          { label: 'L3 Cache', value: '32 MB Unified L3 Cache' },
          { label: 'TDP / Socket Power', value: '65W Base / 76W Max Package Power' },
          { label: 'Socket', value: 'Socket AM4' },
          { label: 'PCIe Support', value: 'PCIe 4.0 (24 Lanes Total)' }
        ],
        features: [
          'Zen 3 single-CCD architecture with unified 32MB L3 cache eliminating cross-core latency',
          'Simultaneous Multi-Threading (SMT) for 12 parallel execution threads',
          'Precision Boost 2 dynamically scales clock speeds based on AK400 thermal headroom',
          'Ultra-low 65W TDP package ensures cool operating thermals (<62°C) under sustained compilation'
        ],
        roleInThermal: 'High-efficiency 65W thermal load directly aligned with DeepCool AK400 and rear exhaust fan corridor.'
      },
      {
        name: 'Motherboard',
        category: 'motherboard',
        model: 'B550M DS3H AC WiFi',
        brand: 'Gigabyte',
        icon: 'fa-chess-board',
        badge: 'Micro-ATX • PCIe 4.0 • Wi-Fi + BT',
        accentColor: '#ec4899',
        details: [
          { label: 'Form Factor', value: 'Micro-ATX (244 x 244 mm)' },
          { label: 'CPU Socket', value: 'AMD AM4 (Ryzen 5000 / 4000 / 3000 Series)' },
          { label: 'Power Delivery', value: '5+3 Phases Pure Digital VRM with Low RDS(on) MOSFETs' },
          { label: 'Primary PCIe Slot', value: '1x PCIe 4.0 x16 Ultra Durable Steel Slot' },
          { label: 'Storage Interface', value: 'Dual NVMe M.2 (1x PCIe 4.0 x4 + 1x PCIe 3.0 x2) + 4x SATA 6Gb/s' },
          { label: 'Wireless Connectivity', value: 'Intel Dual Band 802.11ac Wi-Fi + Bluetooth 4.2' },
          { label: 'Networking', value: 'Realtek GbE Gaming LAN with Bandwidth Management' }
        ],
        features: [
          'PCIe 4.0 x16 slot unlocks full bandwidth for high-speed GPUs and accelerators',
          'Dual NVMe M.2 slots for ultrafast Gen4 OS boot and secondary storage',
          'Onboard Intel Dual-Band 802.11ac Wi-Fi and Bluetooth 4.2 for versatile wireless setups',
          'Q-Flash Plus allows BIOS updating without installing CPU, memory, or GPU',
          'Smart Fan 5 with multi-zone temperature sensors and hybrid fan headers'
        ],
        roleInThermal: 'Low RDS(on) MOSFETs cooled by continuous downward and horizontal air wash from front intake and top exhaust.'
      },
      {
        name: 'CPU Cooler',
        category: 'cooler',
        model: 'AK400 Performance Air Cooler',
        brand: 'DeepCool',
        icon: 'fa-snowflake',
        badge: '4 Heatpipes • FDB Fan • 220W TDP',
        accentColor: '#06b6d4',
        details: [
          { label: 'Cooler Type', value: 'Single-Tower Heatsink with Matrix Fin Stack' },
          { label: 'Heatpipes', value: '4x Ø6mm Direct-Touch Copper Heatpipes' },
          { label: 'Cooling Capacity', value: 'Up to 220W TDP Heat Dissipation' },
          { label: 'Included Fan', value: '1x 120mm Fluid Dynamic Bearing (FDB) PWM Fan' },
          { label: 'Fan Speed', value: '500 ~ 1,850 RPM ±10%' },
          { label: 'Airflow Output', value: 'Up to 66.47 CFM' },
          { label: 'Noise Ceiling', value: '≤ 29.0 dBA (Ultra-Quiet FDB Bearing)' },
          { label: 'RAM Clearance', value: '100% Unobstructed RAM Slot Access' }
        ],
        features: [
          'Distinctive matrix fin array accelerates laminar airflow through the fin stack',
          'Premium checkerboard decorative top cover gives a clean modern aesthetic',
          'Fluid Dynamic Bearing (FDB) fan maximizes longevity and minimizes motor hum',
          'Asymmetrical heatpipe layout guarantees zero overhang over motherboard RAM slots'
        ],
        roleInThermal: 'Direct-touch copper heatpipes swiftly pull heat from Ryzen 5 5600, pushing it straight toward the rear exhaust.'
      },
      {
        name: 'Dedicated Graphics (GPU)',
        category: 'gpu',
        model: 'GeForce GTX 1650 Super 4GB GDDR6',
        brand: 'NVIDIA',
        icon: 'fa-gamepad',
        badge: '4GB GDDR6 • 1280 Cores • 100W',
        accentColor: '#10b981',
        details: [
          { label: 'Architecture', value: 'NVIDIA Turing (TU116 Die, 12nm TSMC)' },
          { label: 'CUDA Cores', value: '1,280 CUDA Cores (+43% over GTX 1650 non-super)' },
          { label: 'VRAM Capacity', value: '4 GB GDDR6' },
          { label: 'Memory Bus & Speed', value: '128-bit Bus Width • 12 Gbps (192 GB/s Bandwidth)' },
          { label: 'Base / Boost Clock', value: '1,530 MHz / 1,725 MHz Boost' },
          { label: 'Power Consumption', value: '100W TDP' },
          { label: 'Power Connector', value: '1x 6-Pin PCIe Power Cable' },
          { label: 'Cooling Design', value: 'Dual Axial Fans with Direct Copper Heatpipes' }
        ],
        features: [
          'Turing NVENC hardware video encoder delivering broadcast-quality streaming and encoding',
          'Upgraded GDDR6 memory providing 192 GB/s memory bandwidth (+50% vs GTX 1650 GDDR5)',
          'Efficient 100W power draw leaves massive +240W headroom on the 450W Bronze PSU',
          'Compact dual-slot footprint promotes unobstructed front-to-back chassis circulation'
        ],
        roleInThermal: 'Dual axial fans draw fresh air from lower front intake and discharge warm plume into top and rear exhaust flow.'
      },
      {
        name: 'System Memory (RAM)',
        category: 'ram',
        model: '16GB (2x 8GB) DDR4 3200MHz CL16',
        brand: 'High-Performance Kit',
        icon: 'fa-memory',
        badge: '16GB (2x8GB) • 3200MHz CL16',
        accentColor: '#818cf8',
        details: [
          { label: 'Capacity', value: '16 GB (2x 8GB Dual-Channel Kit)' },
          { label: 'Speed / Frequency', value: 'DDR4 3200 MHz (PC4-25600)' },
          { label: 'Tested Latency', value: 'CL16 (16-18-18-36)' },
          { label: 'Operating Voltage', value: '1.35V' },
          { label: 'Infinity Fabric Match', value: '1:1 Ratio with AMD FCLK at 1,600 MHz' },
          { label: 'Form Factor', value: 'Low-Profile Anodized Aluminum Heatsink' }
        ],
        features: [
          'Dual-channel configuration delivers 51.2 GB/s memory bandwidth to the Ryzen 5 5600',
          '1:1 coupled mode with AMD Infinity Fabric minimizes memory controller latency',
          'Anodized aluminum heat spreaders ensure reliable heat dissipation under prolonged tasks',
          'Full physical clearance under the DeepCool AK400 heatsink'
        ],
        roleInThermal: 'Heatsinks radiate memory heat directly into the front intake air stream before rising to the top exhaust fans.'
      },
      {
        name: 'Primary Storage (SSD)',
        category: 'storage',
        model: '512GB PCIe 4.0 NVMe M.2 SSD',
        brand: 'High-Speed Gen4 NVMe',
        icon: 'fa-bolt',
        badge: 'PCIe 4.0 NVMe • Up to 5,000 MB/s',
        accentColor: '#14b8a6',
        details: [
          { label: 'Form Factor', value: 'M.2 2280 NVMe' },
          { label: 'Interface', value: 'PCIe Gen 4.0 x4, NVMe 1.4' },
          { label: 'Sequential Read', value: 'Up to 5,000 MB/s' },
          { label: 'Sequential Write', value: 'Up to 3,600 MB/s' },
          { label: 'NAND Flash', value: '3D TLC NAND Flash' },
          { label: 'Primary Use', value: 'OS Boot, Development IDEs, Docker Images & Node Modules' }
        ],
        features: [
          'High-bandwidth PCIe 4.0 interface directly wired to Ryzen 5 5600 CPU lanes',
          'Sub-second boot times, instant application launches, and fast Git repository indexing',
          'Advanced thermal throttling protection and active wear leveling algorithms'
        ],
        roleInThermal: 'Directly cooled by the intake air stream from the front upper 120mm ARGB fan.'
      },
      {
        name: 'Secondary Storage (SSD)',
        category: 'storage',
        model: '1TB High-Performance SATA SSD',
        brand: 'High-End Solid State Drive',
        icon: 'fa-hard-drive',
        badge: '1 TB • SATA III 6Gb/s • Silent',
        accentColor: '#0ea5e9',
        details: [
          { label: 'Storage Capacity', value: '1,000 GB (1 TB)' },
          { label: 'Interface', value: 'SATA III 6.0 Gb/s' },
          { label: 'Sequential Read', value: 'Up to 550 MB/s' },
          { label: 'Sequential Write', value: 'Up to 520 MB/s' },
          { label: 'Acoustics', value: '0.0 dBA (Completely Silent Solid-State Operation)' },
          { label: 'Primary Use', value: 'Project Archives, Virtual Machine Volumes & Media Assets' }
        ],
        features: [
          'Massive 1TB secondary storage pool with zero rotational motor noise or vibration',
          'Instant random 4K read/write access for fast database reads and build caching',
          'Sturdy 2.5-inch metal enclosure mounted neatly in the chassis storage bay'
        ],
        roleInThermal: 'Consumes less than 2.5W, generating near-zero thermal load inside the lower chassis.'
      },
      {
        name: 'Power Supply (PSU)',
        category: 'psu',
        model: '450W 80 PLUS Bronze Certified',
        brand: 'High-Efficiency PSU',
        icon: 'fa-bolt',
        badge: '450W • 80 PLUS Bronze',
        accentColor: '#eab308',
        details: [
          { label: 'Continuous Output', value: '450 Watts Continuous Power Delivery' },
          { label: 'Efficiency Rating', value: '80 PLUS Bronze Certified (Up to 85% Efficiency)' },
          { label: 'Cooling Solution', value: '120mm Ultra-Quiet Temperature-Controlled Hydraulic Fan' },
          { label: 'Dedicated PCIe Power', value: '1x 6+2 Pin PCIe Connector (Powers GTX 1650 Super)' },
          { label: 'CPU EPS Delivery', value: '1x 8-Pin (4+4) EPS 12V Solid Pin Delivery' },
          { label: 'System Peak Draw', value: '~200W Peak Load (~250W PSU Safety Margin)' },
          { label: 'Protection Suite', value: 'OVP, UVP, OPP, SCP, OCP' }
        ],
        features: [
          'Exceptional efficiency curve: operating at 45-50% load sweet spot for maximum electrical efficiency',
          'Over 240W of power headroom ensures cool, quiet fan curves even under full CPU + GPU load',
          'Full circuit protection suite safeguards all connected components against power surges',
          'Dedicated lower chamber mounting prevents PSU heat from entering the upper motherboard zone'
        ],
        roleInThermal: 'Draws independent cool air from the chassis bottom dust filter and exhausts out the rear.'
      },
      {
        name: 'PC Chassis (Case)',
        category: 'case',
        model: 'Maxcool Inferno MC5 High-Airflow',
        brand: 'Maxcool',
        icon: 'fa-box',
        badge: '5 Fans • Mesh Front • Chimney Exhaust',
        accentColor: '#f43f5e',
        details: [
          { label: 'Chassis Dimensions', value: '380 x 200 x 450 mm (Mid-Tower)' },
          { label: 'Materials', value: 'SPCC Steel Chassis + High-Permeability Front Mesh + Tempered Glass' },
          { label: 'Fan Configuration', value: '5 Fans Total (2 Front Intake + 1 Rear Exhaust + 2 Top Exhaust)' },
          { label: 'Front Fan Mounts', value: '2x 120mm ARGB Fans (Pre-installed Intake)' },
          { label: 'Rear Fan Mount', value: '1x 120mm ARGB Fan (Pre-installed Exhaust)' },
          { label: 'Top Fan Mounts', value: '2x 120mm ARGB Fans (Pre-installed Chimney Exhaust)' },
          { label: 'Dust Filtration', value: 'Top Magnetic Dust Filter + Bottom PSU Removable Filter' },
          { label: 'Clearances', value: 'GPU: Up to 320mm • CPU Cooler: Up to 165mm • PSU: Up to 160mm' }
        ],
        features: [
          'Full 5-fan layout provides rapid chimney air extraction, pulling rising hot air straight up and out',
          'High-permeability front mesh panel maximizes fresh cold air intake for CPU and GPU',
          'Edge-to-edge tempered glass side panel provides complete view of the interior and components',
          'Top magnetic dust filter allows high exhaust airflow while protecting internals when powered down'
        ],
        roleInThermal: 'Dual front intake fans supply cold air, while triple exhaust fans (1 rear + 2 top) create swift vertical chimney extraction.'
      },
      {
        name: 'Chassis Fans & Aerodynamics',
        category: 'fans',
        model: 'Maxcool Inferno 120mm ARGB 5-Fan Array',
        brand: 'Maxcool',
        icon: 'fa-fan',
        badge: '5x 120mm ARGB • 2 In / 3 Out',
        accentColor: '#06b6d4',
        details: [
          { label: 'Fan Count & Size', value: '5x 120mm Hydraulic Bearing ARGB Fans' },
          { label: 'Arrangement', value: '2 Front Intake • 1 Rear Exhaust • 2 Top Chimney Exhaust' },
          { label: 'Intake CFM', value: '104 CFM (2x 52 CFM Front Fans)' },
          { label: 'Exhaust CFM', value: '132 CFM (52 CFM Rear + 2x 40 CFM Top)' },
          { label: 'CFM Differential', value: '-28 CFM (High Heat Extraction Chimney Flow)' },
          { label: 'Fan Speed', value: '600 ~ 1,500 RPM ±10%' },
          { label: 'Acoustics', value: '21.0 ~ 24.5 dBA (Quiet Studio Acoustic Profile)' }
        ],
        features: [
          'Synchronized ARGB lighting rings with dynamic motherboard header illumination',
          'Curved aerodynamic fan blades optimized for steady static pressure through chassis mesh',
          'Chimney flow architecture prevents GPU hot air pockets from forming above the PCIe slot',
          'Quiet operation at balanced speeds maintaining optimal developer focus'
        ],
        roleInThermal: 'Rapidly exhausts thermal energy rising off the DeepCool AK400 and GTX 1650 Super.'
      },
      {
        name: 'Display & Workspace',
        category: 'gpu',
        model: 'Gigabyte 25" 200Hz IPS Gaming Display',
        brand: 'Gigabyte',
        icon: 'fa-tv',
        badge: '25" 200Hz • 1ms MPRT • SuperSpeed IPS',
        accentColor: '#38bdf8',
        details: [
          { label: 'Panel Size / Type', value: '25-Inch SuperSpeed (SS) IPS Panel' },
          { label: 'Resolution', value: 'Full HD 1920 x 1080 Pixels' },
          { label: 'Refresh Rate', value: '200 Hz Ultra-High Refresh Rate (0.5ms GTG / 1ms MPRT)' },
          { label: 'Color Gamut', value: '125% sRGB / 90% DCI-P3 Wide Color Spectrum' },
          { label: 'Sync Technology', value: 'AMD FreeSync Premium & NVIDIA G-Sync Compatible' },
          { label: 'Ergonomics', value: 'Tilt Adjustment with Eye Safe Low Blue Light & Flicker-Free' }
        ],
        features: [
          '200Hz ultra-fluid refresh rate ensures buttery-smooth cursor tracking and IDE scrolling',
          'SuperSpeed IPS technology delivers vibrant, accurate colors for front-end design and UI work',
          'Full HD resolution is the native sweet-spot match for the NVIDIA GTX 1650 Super',
          'Flicker-free and low blue light certification reduces fatigue during prolonged dev sessions'
        ],
        roleInThermal: 'External display: operates on independent DC power outside the chassis thermal perimeter.'
      }
    ];
  }
  if (rigId === 'deepcool-matrexx40') {
    return [
      {
        name: 'Processor (CPU)',
        category: 'cpu',
        model: 'Core i5-12400 12th Gen',
        brand: 'Intel',
        icon: 'fa-microchip',
        badge: '6 P-Cores / 12 Threads • 4.40 GHz',
        accentColor: '#0284c7',
        details: [
          { label: 'Architecture', value: 'Alder Lake (Intel 7 Process)' },
          { label: 'Cores / Threads', value: '6 Golden Cove P-Cores / 12 Threads' },
          { label: 'Base Clock', value: '2.50 GHz' },
          { label: 'Max Turbo Frequency', value: '4.40 GHz' },
          { label: 'Smart Cache', value: '18 MB Intel Smart Cache' },
          { label: 'TDP / Power', value: '65W Base / 117W Max Turbo' },
          { label: 'Socket', value: 'LGA 1700' },
          { label: 'PCIe Support', value: 'PCIe 5.0 & PCIe 4.0 lanes' }
        ],
        features: [
          '6 Golden Cove performance microarchitecture cores with high single-thread IPC',
          'Hyper-Threading enabled for 12 parallel threads ideal for multi-tasking and compilation',
          '18MB large Intel Smart Cache reducing memory access latency',
          'Low 65W base power footprint ensuring cool, whisper-quiet system operation'
        ],
        roleInThermal: 'High-IPC 65W base operating envelope; thermal dissipation routes directly out through rear exhaust fan.'
      },
      {
        name: 'Motherboard',
        category: 'motherboard',
        model: 'B660M DS3H DDR4',
        brand: 'Gigabyte',
        icon: 'fa-chess-board',
        badge: 'Micro-ATX • PCIe 4.0 • 2.5GbE',
        accentColor: '#ec4899',
        details: [
          { label: 'Form Factor', value: 'Micro-ATX (244 x 244 mm)' },
          { label: 'CPU Socket', value: 'LGA 1700 (12th / 13th / 14th Gen Intel)' },
          { label: 'Power Phases', value: '6+2+1 Phases Hybrid Digital VRM with Heatsink' },
          { label: 'Primary PCIe Slot', value: '1x PCIe 4.0 x16 Steel Armor Slot' },
          { label: 'Storage Interface', value: 'Dual PCIe 4.0 x4 M.2 Slots (Thermal Guard) + 4x SATA 6Gb/s' },
          { label: 'Networking', value: 'Fast 2.5 GbE Gaming LAN (Realtek)' },
          { label: 'Connectivity', value: 'USB 3.2 Gen 2 Type-C (10Gbps), DisplayPort, HDMI' }
        ],
        features: [
          'PCIe 4.0 x16 slot unlocks full graphics card and PCIe device throughput',
          'Dual ultra-fast PCIe 4.0 M.2 slots for high-speed NVMe storage',
          'Smart Fan 6 with hybrid fan headers and multi-point temperature sensors',
          'High-end audio capacitors with dedicated audio noise guard'
        ],
        roleInThermal: 'Extended aluminum heatsinks over the 6+2+1 VRM phases cooled by direct airflow from the front middle fan.'
      },
      {
        name: 'System Memory (RAM)',
        category: 'ram',
        model: 'Vengeance LPX 16GB (2x 8GB) DDR4',
        brand: 'Corsair',
        icon: 'fa-memory',
        badge: '16GB (2x8GB) • 3200MHz CL16',
        accentColor: '#818cf8',
        details: [
          { label: 'Capacity', value: '16 GB (2x 8GB Dual-Channel Kit)' },
          { label: 'Speed / Frequency', value: 'DDR4 3200 MHz (PC4-25600)' },
          { label: 'Tested Latency', value: 'CL16 (16-20-20-38)' },
          { label: 'Tested Voltage', value: '1.35V' },
          { label: 'Form Factor', value: 'Low-Profile (34mm height, 100% cooler clearance)' },
          { label: 'XMP Support', value: 'Intel XMP 2.0 Automatic Overclocking' }
        ],
        features: [
          'Pure aluminum low-profile heat spreaders for rapid thermal dissipation',
          'Custom high-performance PCB for exceptional signal integrity and stability',
          'Dual-channel configuration delivering 51.2 GB/s peak memory throughput',
          'Compact 34mm height fits comfortably under any air cooler or front fan'
        ],
        roleInThermal: 'Anodized aluminum heat spreaders radiate heat into the direct intake stream from Front Middle Fan.'
      },
      {
        name: 'Primary Storage (SSD)',
        category: 'storage',
        model: '980 PRO 250GB PCIe 4.0 NVMe M.2 SSD',
        brand: 'Samsung',
        icon: 'fa-bolt',
        badge: 'PCIe 4.0 NVMe • Up to 6,400 MB/s',
        accentColor: '#14b8a6',
        details: [
          { label: 'Form Factor', value: 'M.2 2280 NVMe' },
          { label: 'Interface', value: 'PCIe Gen 4.0 x4, NVMe 1.3c' },
          { label: 'Sequential Read', value: 'Up to 6,400 MB/s' },
          { label: 'Sequential Write', value: 'Up to 2,700 MB/s' },
          { label: 'SSD Controller', value: 'Samsung In-House Elpis (8nm Controller)' },
          { label: 'Thermal Shielding', value: 'Nickel-Coated Controller + Heat Spreader Label' },
          { label: 'NAND Flash', value: 'Samsung V-NAND 3-bit MLC' },
          { label: 'Endurance Rating', value: '150 TBW' }
        ],
        features: [
          'Next-generation PCIe 4.0 throughput doubling standard PCIe 3.0 transfer rates',
          'Custom Samsung Elpis controller with nickel coating for enhanced heat dissipation',
          'Dynamic Thermal Guard technology maintains optimal operating temperatures',
          'Lightning-fast OS boot times, sub-second IDE launches, and instant project loading'
        ],
        roleInThermal: 'Nickel-coated controller transfers heat directly into the front intake air stream, preventing thermal throttling.'
      },
      {
        name: 'Secondary Storage (HDD)',
        category: 'storage',
        model: '2TB High-Capacity Hard Drive',
        brand: 'High-Reliability Mechanical Drive',
        icon: 'fa-hard-drive',
        badge: '2 TB • 7200 RPM • SATA 6Gb/s',
        accentColor: '#0ea5e9',
        details: [
          { label: 'Storage Capacity', value: '2,000 GB (2 TB)' },
          { label: 'Interface', value: 'SATA III 6.0 Gb/s' },
          { label: 'Rotational Speed', value: '7200 RPM' },
          { label: 'Cache Buffer', value: '256 MB High-Speed Multi-Tiered Cache' },
          { label: 'Drive Form Factor', value: '3.5-inch Internal Hard Drive' },
          { label: 'Primary Use', value: 'Bulk Data Archiving, Virtual Machines & Datasets' }
        ],
        features: [
          'Massive 2TB secondary volume for large database dumps, project archives, and backups',
          'Direct high-speed SATA 6Gb/s interface to the Gigabyte B660M motherboard',
          'Anti-vibration mount inside the lower MATREXX 40 drive cage'
        ],
        roleInThermal: 'Located in the lower PSU shroud compartment, directly cooled by the Front Bottom intake fan.'
      },
      {
        name: 'Graphics Card (GPU)',
        category: 'gpu',
        model: 'Radeon R7 360 2GB GDDR5',
        brand: 'AMD',
        icon: 'fa-gamepad',
        badge: '2GB GDDR5 • 100W • 1x 6-Pin PCIe',
        accentColor: '#f43f5e',
        details: [
          { label: 'Architecture', value: 'AMD Graphics Core Next (GCN 2.0 / Tobago XT)' },
          { label: 'Stream Processors', value: '768 Stream Processors (12 Compute Units)' },
          { label: 'VRAM Capacity', value: '2 GB GDDR5' },
          { label: 'Memory Interface', value: '128-bit Bus Width (104 GB/s Bandwidth)' },
          { label: 'Engine Clock', value: '1,050 MHz' },
          { label: 'Power Consumption', value: '100W TDP' },
          { label: 'Auxiliary Power', value: '1x 6-Pin PCIe Power Connector' },
          { label: 'Display Outputs', value: 'DisplayPort 1.2, HDMI 1.4a, Dual-Link DVI-I' }
        ],
        features: [
          'Hardware video acceleration (VCE) for hardware-accelerated video decoding',
          'DirectX 12, Vulkan, and OpenGL 4.5 API support',
          'Full support for AMD FreeSync on the ASUS VA249HG 120Hz IPS display',
          'Compact dual-slot design leaving massive open volume for unrestricted front-to-back chassis airflow'
        ],
        roleInThermal: 'Single axial fan draws fresh air from the lower chamber and discharges ~100W heat plume toward the rear exhaust.'
      },
      {
        name: 'Power Supply (PSU)',
        category: 'psu',
        model: 'Corsair CV650 (650 Watts)',
        brand: 'Corsair',
        icon: 'fa-bolt',
        badge: '650W • 80 PLUS Bronze',
        accentColor: '#eab308',
        details: [
          { label: 'Continuous Output', value: '650 Watts Continuous Power' },
          { label: 'Efficiency Rating', value: '80 PLUS Bronze Certified (Up to 88% Efficiency)' },
          { label: 'Cooling Solution', value: '120mm Low-Noise Thermally Controlled Fan' },
          { label: 'Enclosure Length', value: 'Compact 125mm length for easy cable routing' },
          { label: 'Single +12V Rail', value: 'Up to 52A (624W Dedicated Power)' },
          { label: 'Protection Suite', value: 'OVP, UVP, SCP, OPP, OTP' }
        ],
        features: [
          'Guaranteed continuous power delivery for rock-solid system stability',
          '120mm thermally controlled fan remains quiet under low-to-moderate productivity loads',
          'Black sleeved cables and black powder-coated casing match modern chassis aesthetics',
          'Compact 125mm casing fits comfortably inside the MATREXX 40 shroud with ample room for HDD cables'
        ],
        roleInThermal: 'Draws fresh air from the bottom dust-filtered case vent and exhausts out the rear, operating in a separate thermal zone.'
      },
      {
        name: 'PC Chassis (Case)',
        category: 'case',
        model: 'DeepCool MATREXX 40 3FS Mid-Tower',
        brand: 'DeepCool',
        icon: 'fa-box',
        badge: '3FS Tri-Color • Mesh Airflow',
        accentColor: '#06b6d4',
        details: [
          { label: 'Chassis Dimensions', value: '400 x 215 x 431 mm (Micro-ATX / Mini-ITX)' },
          { label: 'Materials', value: 'SPCC Steel + ABS Plastic + Tempered Glass (Side Panel)' },
          { label: 'Pre-installed Fans', value: '3x 120mm Tri-Color LED Fans (2 Front + 1 Rear)' },
          { label: 'Total Fan Capacity', value: 'Up to 6x 120mm / 4x 140mm Fans' },
          { label: 'Front Fan Mounts', value: '3x 120mm / 2x 140mm (Pre-installed with 2x 120mm 3FS Fans)' },
          { label: 'Top Fan Mounts', value: '2x 120mm / 2x 140mm (Magnetic Dust Filter)' },
          { label: 'Rear Fan Mount', value: '1x 120mm (Pre-installed with 1x 120mm 3FS Fan)' },
          { label: 'Clearances', value: 'GPU Length: 320mm • CPU Cooler Height: 165mm • PSU: 160mm' },
          { label: 'Dust Filtration', value: 'Top Magnetic Mesh + Bottom PSU Dust Filter' }
        ],
        features: [
          'High-permeability front mesh panel with dual-side ventilation slits for massive intake airflow',
          'Factory pre-installed with 3x 120mm Tri-Color LED fans producing vibrant lighting with zero RGB controller needed',
          'Edge-to-edge tempered glass side panel showcasing the internal components',
          'Optimized Micro-ATX chassis volume ensuring dense, rapid front-to-back laminar air displacement'
        ],
        roleInThermal: 'Encloses the Micro-ATX thermal chamber; geometric front mesh provides cold intake while the PSU shroud routes lower air to the HDD and PSU.'
      },
      {
        name: 'Cooling & Case Fans',
        category: 'fans',
        model: 'DeepCool 3FS Tri-Color Array (2 Front + 1 Rear + 2 Top Slots)',
        brand: 'DeepCool 3FS Series',
        icon: 'fa-wind',
        badge: '3x 120mm Pre-installed (Expandable to 6)',
        accentColor: '#10b981',
        details: [
          { label: 'Front Middle Intake', value: '1x 120mm Tri-Color LED Fan (Feeds CPU & GPU)' },
          { label: 'Front Bottom Intake', value: '1x 120mm Tri-Color LED Fan (Feeds GPU & HDD/PSU)' },
          { label: 'Rear Exhaust', value: '1x 120mm Tri-Color LED Fan (Active Evacuation)' },
          { label: 'Top Rear Mount', value: '1x 120mm Optional Fan Slot (Magnetic Mesh)' },
          { label: 'Top Front Mount', value: '1x 120mm Optional Fan Slot (Magnetic Mesh)' },
          { label: 'Current Intake CFM', value: '~104 CFM (2x 120mm @ 1200 RPM)' },
          { label: 'Current Exhaust CFM', value: '~52 CFM (1x 120mm @ 1200 RPM)' },
          { label: 'Net Chamber Pressure', value: '+52 CFM (Strong Positive Pressure)' }
        ],
        features: [
          '2 Front intake fans deliver focused, pressurized cold air directly through the front mesh',
          'Generates natural positive pressure preventing dust infiltration through unfiltered rear expansion slots',
          'Tri-Color LED illumination provides dynamic aesthetic glow without requiring software bloatware',
          'Expandable top panel supports 2 supplementary 120mm/140mm exhaust fans or 240mm liquid AIO'
        ],
        roleInThermal: 'Drives linear front-to-back convection, sweeping cool ambient air across the B660M VRMs, 980 PRO NVMe, i5-12400, and R7 360.'
      },
      {
        name: 'Display & Input Peripherals',
        category: 'fans',
        model: 'ASUS VA249HG 120Hz IPS & Dareu A87 Alpha TKL',
        brand: 'ASUS & Dareu',
        icon: 'fa-desktop',
        badge: '120Hz IPS Eye Care • TKL Mechanical',
        accentColor: '#a855f7',
        details: [
          { label: 'Monitor Screen', value: '23.8-inch Full HD (1920 x 1080) IPS Wide-View Panel' },
          { label: 'Refresh Rate', value: '120Hz Smooth Display (2x standard 60Hz)' },
          { label: 'Response Time', value: '1ms MPRT (Moving Picture Response Time)' },
          { label: 'Eye Care Technology', value: 'TÜV Rheinland-certified Flicker-Free & Low Blue Light' },
          { label: 'Sync Technology', value: 'Adaptive-Sync / FreeSync (Perfect pairing with Radeon R7 360)' },
          { label: 'Mechanical Keyboard', value: 'Dareu A87 Alpha Tenkeyless (TKL) Mechanical Keyboard' },
          { label: 'Keycaps / Switches', value: 'Durable Mechanical Switches with PBT Double-Shot Keycaps' },
          { label: 'Form Factor', value: 'Compact 87-Key Tenkeyless Form Factor maximizing mouse desk space' }
        ],
        features: [
          'Ultra-smooth 120Hz refresh rate creates fluid cursor tracking, code scrolling, and animation testing',
          'IPS panel ensures 178° wide viewing angles and accurate color reproduction for design work',
          'Eye Care filter prevents eye strain during marathon coding and engineering sessions',
          'Dareu A87 mechanical keyboard provides tactile feedback, zero ghosting, and compact desk footprint'
        ],
        roleInThermal: 'Desktop ergonomics: external peripherals draw zero thermal dissipation from the internal PC chassis.'
      }
    ];
  }
  return [
    {
      name: 'Processor (CPU)',
      category: 'cpu',
      model: 'Core i5-10400F 10th Gen',
      brand: 'Intel',
      icon: 'fa-microchip',
      badge: '6C / 12T • 4.30 GHz',
      accentColor: '#0284c7',
      details: [
        { label: 'Architecture', value: 'Comet Lake (14nm)' },
        { label: 'Cores / Threads', value: '6 Cores / 12 Threads' },
        { label: 'Base Clock', value: '2.90 GHz' },
        { label: 'Max Turbo Frequency', value: '4.30 GHz' },
        { label: 'Smart Cache', value: '12 MB Intel Smart Cache' },
        { label: 'TDP / Power', value: '65W (Low thermal load)' }
      ],
      features: [
        'Intel Turbo Boost Technology 2.0',
        'Hyper-Threading enabled for multi-threaded compilation',
        'Excellent thermal efficiency under sustained load',
        'Direct PCIe 3.0 lanes to GPU & NVMe'
      ],
      roleInThermal: 'Generates up to ~65W of heat under full load; dissipates directly into the AG400 copper heatpipes.'
    },
    {
      name: 'CPU Tower Cooler',
      category: 'cooler',
      model: 'AG400 Single-Tower Air Cooler',
      brand: 'DeepCool',
      icon: 'fa-fan',
      badge: '220W TDP • Direct-Touch',
      accentColor: '#38bdf8',
      details: [
        { label: 'Heatpipes', value: '4x Ø6mm Direct-Touch Copper' },
        { label: 'Fan Size', value: '120mm PWM (Hydro Bearing)' },
        { label: 'Fan Speed', value: '500 – 2000 RPM ±10%' },
        { label: 'Max Airflow', value: '75.89 CFM' },
        { label: 'Air Pressure', value: '2.53 mmAq static pressure' },
        { label: 'Noise Level', value: '≤ 31.6 dB(A) at max speed' }
      ],
      features: [
        'Dense matrix fin design for maximum thermal dissipation area',
        'Hydro bearing fan for long lifespan and silent acoustic profile',
        'Inline push airflow directs heat straight to the rear exhaust fan',
        'Offset heatpipe layout ensuring 100% RAM clearance'
      ],
      roleInThermal: 'Pulls incoming cool air from front intake fans, pushes it through aluminum fins, and directs warm air directly to the rear exhaust fan.'
    },
    {
      name: 'Graphics Card (GPU)',
      category: 'gpu',
      model: 'GeForce RTX 3060 12GB (Triple-Fan Edition)',
      brand: 'NVIDIA',
      icon: 'fa-gamepad',
      badge: '12GB GDDR6 • Triple-Fan',
      accentColor: '#10b981',
      details: [
        { label: 'CUDA Cores', value: '3,584 Cores' },
        { label: 'VRAM', value: '12 GB GDDR6 (192-bit)' },
        { label: 'Memory Speed', value: '15 Gbps (360 GB/s bandwidth)' },
        { label: 'Base / Boost Clock', value: '1,320 MHz / 1,777 MHz' },
        { label: 'Thermal Design Power', value: '170W TDP' },
        { label: 'Cooling Solution', value: 'Triple Axial Fans with Flow-Through Upward Airflow' }
      ],
      features: [
        '2nd Gen Ray Tracing Cores & 3rd Gen Tensor Cores',
        'NVIDIA DLSS AI upscaling and acceleration',
        'Generous 12GB VRAM buffer ideal for AI inference and graphic workflows',
        'Triple axial fans draw fresh air from below and push airflow directly upward through heatsink fins',
        'Vented screen backplate directs heated air up toward the rear and top exhaust stream'
      ],
      roleInThermal: 'Triple axial fans pull cool air from the lower chamber and project airflow upward through the heatsink toward top and rear exhaust.'
    },
    {
      name: 'System Memory (RAM)',
      category: 'ram',
      model: '32 GB Dual-Channel DDR4',
      brand: 'High-Performance Kit',
      icon: 'fa-memory',
      badge: '32GB • 3200 MHz',
      accentColor: '#818cf8',
      details: [
        { label: 'Capacity', value: '32 GB (2x 16GB Dual-Channel)' },
        { label: 'Memory Type', value: 'DDR4 SDRAM' },
        { label: 'Tested Frequency', value: '3200 MHz' },
        { label: 'Tested Latency', value: 'CL16 (16-18-18-36)' },
        { label: 'Voltage', value: '1.35V' },
        { label: 'Profile Support', value: 'Intel XMP 2.0 Ready' }
      ],
      features: [
        'Dual-channel configuration doubling effective bandwidth',
        'Ample 32GB headroom for heavy IDEs, Docker, and multi-tasking',
        'Low-profile anodized aluminum heat spreaders for passive cooling',
        'Optimal positioning directly in the front fan intake stream'
      ],
      roleInThermal: 'Receives uninterrupted cool airflow from the top front intake fan for passive heat dissipation.'
    },
    {
      name: 'PC Chassis (Case)',
      category: 'case',
      model: 'darkFlash Leo (Leo TG) ATX Mid-Tower',
      brand: 'darkFlash',
      icon: 'fa-box',
      badge: 'Carbon Armor Iron-Mesh',
      accentColor: '#f59e0b',
      details: [
        { label: 'Chassis Dimensions', value: '349 x 190 x 430 mm (0.5mm SPCC Steel)' },
        { label: 'Front Panel', value: 'Faceted "Carbon Armor" Geometric Iron-Mesh' },
        { label: 'Side Panel', value: '4mm Edge-to-Edge Tempered Glass' },
        { label: 'Total Fan Capacity', value: 'Up to 6x 120mm Fans (3 Front, 2 Top, 1 Rear)' },
        { label: 'Radiator Support', value: 'Front: Up to 240mm Water-Cooling' },
        { label: 'Clearance Limits', value: 'GPU: Max 280mm • CPU Cooler: Max 165mm' },
        { label: 'Drive Bays', value: '2x 3.5" HDD & 2x 2.5" SSD (Under Shroud)' },
        { label: 'Dust Filtration', value: 'Top Magnetic Mesh + Bottom PSU Slide Filter' }
      ],
      features: [
        'Faceted iron-mesh front panel provides high static intake with low acoustic turbulence',
        'Full-length PSU shroud with front pass-through channel cooling the drive cage and PSU',
        'Accommodates up to 2x 120mm top exhaust fans under the top magnetic filter',
        'Wide 165mm CPU cooler clearance comfortably fits the 150mm DeepCool AG400 tower'
      ],
      roleInThermal: 'Encloses the thermal chamber; geometric front mesh provides cold intake pathways while the full shroud routes lower intake directly into the PSU and HDD bays.'
    },
    {
      name: 'Cooling & Case Fans',
      category: 'fans',
      model: 'darkFlash Leo 6-Slot Fan Array (3 Front, 2 Top, 1 Rear)',
      brand: 'High-Static PWM Series',
      icon: 'fa-wind',
      badge: 'Configurable (Up to 6 Fans)',
      accentColor: '#06b6d4',
      details: [
        { label: 'Front Intake Mounts', value: '3x 120mm PWM (Active in Build)' },
        { label: 'Rear Exhaust Mount', value: '1x 120mm PWM (Active in Build)' },
        { label: 'Top Exhaust Mounts', value: '2x 120mm Fan Mounts (Expandable)' },
        { label: 'PSU Ingestion Flow', value: 'Front fan #3 directs cool air into lower PSU shroud' },
        { label: 'Current Intake', value: '~145 CFM (Front 3x 120mm at load)' },
        { label: 'Current Exhaust', value: '~55 CFM (Rear 1x 120mm + Top Convection)' },
        { label: 'Expandable Headroom', value: 'Adding 2x top fans delivers up to ~135 CFM exhaust' }
      ],
      features: [
        'Front Fan #1 feeds cold air into DeepCool AG400 and DDR4 RAM',
        'Front Fan #2 delivers fresh room-temperature air directly to RTX 3060 triple fans',
        'Front Fan #3 delivers high-volume cold air directly into the PSU shroud and HDD bay',
        'Top panel features magnetic dust filter supporting 1 or 2 supplementary 120mm exhaust fans'
      ],
      roleInThermal: 'Front trio delivers 145 CFM of pressurized cold air, dividing between the main CPU/GPU chamber and the lower isolated PSU chamber.'
    },
    {
      name: 'Motherboard',
      category: 'motherboard',
      model: 'Intel B460 / B560 Chipset Board',
      brand: 'Gaming Series',
      icon: 'fa-chess-board',
      badge: 'LGA 1200 • PCIe 3.0/4.0',
      accentColor: '#ec4899',
      details: [
        { label: 'Socket', value: 'LGA 1200' },
        { label: 'Form Factor', value: 'ATX / Micro-ATX' },
        { label: 'PCIe Slots', value: '1x PCIe x16 (Steel Armor), 2x PCIe x1' },
        { label: 'Storage Interface', value: 'Dual M.2 NVMe Slots + 6x SATA III' },
        { label: 'Audio / Network', value: 'Gigabit LAN, 7.1 HD Audio' },
        { label: 'VRM Heatsinks', value: 'Extended Aluminum Heatsinks' }
      ],
      features: [
        'Solid power delivery ensuring stable 65W+ CPU boost states',
        'Heatsink-cooled VRM phases benefiting from AG400 downdraft airflow',
        'Reinforced PCIe slot supporting heavy modern GPUs without sag'
      ],
      roleInThermal: 'VRM circuitry and M.2 shields are cooled by secondary airflow from the top front intake and cooler wake.'
    },
    {
      name: 'Power Supply (PSU)',
      category: 'psu',
      model: '750W 80 Plus Certified',
      brand: 'High-Efficiency Gold/Bronze',
      icon: 'fa-bolt',
      badge: '750W 80+ • Isolated Tunnel',
      accentColor: '#eab308',
      details: [
        { label: 'Wattage', value: '750 Watts Continuous' },
        { label: 'Efficiency Rating', value: '80 PLUS Efficiency (>85% efficiency)' },
        { label: 'Cooling Fan', value: '120mm Low-Noise Fan (Bottom Intake)' },
        { label: 'Thermal Isolation', value: 'Dedicated PSU Shroud with Bottom Filter' },
        { label: 'Safety Protections', value: 'OVP, UVP, OPP, SCP, OCP' }
      ],
      features: [
        'High 750W continuous output providing heavy thermal and electrical stability headroom',
        'Draws cool air from underneath the case and exhausts out the rear',
        'Completely isolated inside the darkFlash Leo lower tunnel from the main CPU/GPU chamber',
        'Benefits from Front Fan #3 direct lower airway airflow'
      ],
      roleInThermal: 'Operates in its own independent thermal loop, not dumping heat into the GPU or CPU zone.'
    },
    {
      name: 'Solid State Drive (Storage)',
      category: 'storage',
      model: '1TB High-Speed NVMe M.2 SSD',
      brand: 'PCIe Gen3 x4',
      icon: 'fa-hard-drive',
      badge: 'NVMe M.2 • Up to 3,500 MB/s',
      accentColor: '#14b8a6',
      details: [
        { label: 'Form Factor', value: 'M.2 2280' },
        { label: 'Interface', value: 'PCIe 3.0 x4, NVMe 1.4' },
        { label: 'Read / Write Speed', value: 'Up to 3,500 MB/s Read / 3,000 MB/s Write' },
        { label: 'Capacity', value: '1,000 GB (1 TB)' },
        { label: 'Endurance', value: '600 TBW' }
      ],
      features: [
        'Near-instant OS boot times and rapid project loading',
        'Direct motherboard slot installation, zero cable clutter in airflow path'
      ],
      roleInThermal: 'Maintains cool operating temperatures via motherboard M.2 shield and direct airflow from front fan #2.'
    },
    {
      name: 'Display & Monitor',
      category: 'case',
      model: 'Gigabyte 25" 200Hz IPS Gaming Monitor',
      brand: 'Gigabyte',
      icon: 'fa-tv',
      badge: '25-Inch • 200Hz Ultra-Fast IPS',
      accentColor: '#38bdf8',
      details: [
        { label: 'Screen Size', value: '25-inch (diagonal) Active Display Area' },
        { label: 'Refresh Rate', value: '200Hz Ultra-High Refresh Rate (3.33x vs standard 60Hz)' },
        { label: 'Resolution', value: 'Full HD (1920 x 1080) 16:9 Aspect Ratio' },
        { label: 'Response Time', value: '1ms Fast Response Time (MPRT)' },
        { label: 'Panel Type', value: 'SuperSpeed IPS (SS IPS) Wide Color Panel' },
        { label: 'Color Gamut', value: '90% DCI-P3 / 120% sRGB Wide Color Spectrum' },
        { label: 'Sync Technology', value: 'AMD FreeSync Premium & G-Sync Compatible (Pairs with RTX 3060)' },
        { label: 'Connectivity', value: 'DisplayPort 1.4 & Dual HDMI 2.0 Inputs' }
      ],
      features: [
        'Ultra-smooth 200Hz refresh rate delivers fluid motion for programming, code navigation, and high-FPS workflows',
        'Fast IPS panel delivers rich 178° viewing angles and wide color fidelity for web & UI development',
        '1ms response time eliminates motion blur and ghosting',
        'G-Sync compatible variable refresh rate matched seamlessly to the RTX 3060 12GB graphics pipeline'
      ],
      roleInThermal: 'External high-refresh display powered via DisplayPort 1.4 directly from the RTX 3060 12GB.'
    }
  ];
}

/**
 * Retrieves high-level hardware summary vitals for the workstation.
 *
 * @param rigId - Active rig preset ID
 * @returns SystemVitalsSummary containing core specs.
 */
export function getSystemVitals(rigId: PcRigPresetId): SystemVitalsSummary {
  if (rigId === 'maxcool-mc5') {
    return {
      cores: '6 Cores / 12 Threads (Ryzen 5 5600 • 4.40 GHz)',
      vram: '4 GB GDDR6 (GTX 1650 Super • 192 GB/s)',
      ram: '16 GB Dual-Channel DDR4-3200 (2x8GB)',
      storage: '1.5 TB (512GB PCIe 4.0 NVMe + 1TB SATA SSD)',
      coolingCapacity: '220W TDP (DeepCool AK400 4-Heatpipe)',
      powerSupply: '450W 80+ Bronze (~200W Peak Load)',
      chassisVolume: '34.2 Liters (380 x 200 x 450 mm)'
    };
  }
  if (rigId === 'deepcool-matrexx40') {
    return {
      cores: '6 P-Cores / 12 Threads (i5-12400 • 4.40 GHz)',
      vram: '2 GB GDDR5 (AMD Radeon R7 360)',
      ram: '16 GB Corsair LPX DDR4-3200 (2x8GB)',
      storage: '2.25 TB (Samsung 980 PRO NVMe + 2TB HDD)',
      coolingCapacity: '65W-220W (Tri-Color 3FS Flow)',
      powerSupply: '650W Corsair CV650 (80+ Bronze)',
      chassisVolume: '37.1 Liters (400 x 215 x 431 mm)'
    };
  }
  return {
    cores: '6 Cores / 12 Threads (4.30 GHz Turbo)',
    vram: '12 GB GDDR6 (192-bit Dedicated VRAM)',
    ram: '32 GB Dual-Channel DDR4-3200',
    storage: '1.75 TB Combined (PCIe 4.0 NVMe + SATA)',
    coolingCapacity: '220W TDP (DeepCool AG400 Direct-Touch)',
    powerSupply: '750W 80+ Gold Certified (High Headroom)',
    chassisVolume: '28.5 Liters (349 x 190 x 430 mm)'
  };
}
