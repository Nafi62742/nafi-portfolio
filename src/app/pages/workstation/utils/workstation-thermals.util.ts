import {
  AirflowConditionReport,
  AirflowLayoutId,
  ComponentConditionDetail,
  CpuCoolerId,
  CpuModelId,
  FanModelId,
  FanSpeedProfile,
  GpuModelId,
  TopFanDirection
} from '@models/workstation.models';
import { getCoolerOptions, getCpuOptions } from '@pages/workstation/data/hardware-options.data';

/** Pure thermal, acoustic and airflow condition calculations. */

/**
 * Generates a comprehensive thermal, acoustic, and aerodynamic condition report
 * based on the active top fan configuration (intake, exhaust, or off), fan speed profile, and chassis layout.
 *
 * @param rearTop - Top-Rear fan direction ('off', 'exhaust', or 'intake').
 * @param frontTop - Top-Front fan direction ('off', 'exhaust', or 'intake').
 * @param speedProfile - Selected fan speed profile ('silent', 'balanced', or 'turbo').
 * @param layoutId - Chassis layout ID ('standard-mesh' or 'dual-chamber').
 * @returns Detailed AirflowConditionReport with advantages, disadvantages, and thermal metrics.
 */
export function getConditionReport(
  rearTop: TopFanDirection = 'off',
  frontTop: TopFanDirection = 'off',
  speedProfile: FanSpeedProfile = 'balanced',
  layoutId: AirflowLayoutId = 'standard-mesh',
  cpuId: CpuModelId = 'i5-10400f',
  coolerId: CpuCoolerId = 'ag400',
  gpuId: GpuModelId = 'rtx-3060',
  fanModelId: FanModelId = 'cl6-argb'
): AirflowConditionReport {
  // Multipliers for speed profiles
  let speedMultiplier: number = 1.0;
  let speedLabel: string = 'Balanced (1,250 RPM)';
  let baseDba: number = 24.2;

  if (speedProfile === 'silent') {
    speedMultiplier = 0.65;
    speedLabel = 'Silent Mode (800 RPM)';
    baseDba = 18.4;
  } else if (speedProfile === 'turbo') {
    speedMultiplier = 1.45;
    speedLabel = 'Turbo Cooling (1,800 RPM)';
    baseDba = 31.5;
  }

  // Dynamic CPU and Cooler Calculations
  let cpuLoadTemp = 63;
  if (speedProfile === 'silent') {
    cpuLoadTemp = 68;
  } else if (speedProfile === 'turbo') {
    cpuLoadTemp = 57;
  }

  // CPU model delta
  if (cpuId === 'i5-12400') {
    cpuLoadTemp -= 2;
  } else if (cpuId === 'i7-10700k') {
    cpuLoadTemp += 11;
  } else if (cpuId === 'i9-10900k') {
    cpuLoadTemp += 19;
  } else if (cpuId === 'r5-5600x') {
    cpuLoadTemp += 1;
  }

  // Cooler model delta
  let coolerNoiseDelta = 0;
  if (coolerId === 'intel-stock') {
    cpuLoadTemp += 15;
    coolerNoiseDelta += 7.5;
  } else if (coolerId === 'peerless-assassin') {
    cpuLoadTemp -= 7;
    coolerNoiseDelta -= 2.2;
  } else if (coolerId === 'aio-240') {
    cpuLoadTemp -= 9;
    coolerNoiseDelta -= 1.0;
  }

  // Case Fan model noise delta
  if (fanModelId === 'noctua-a12') {
    coolerNoiseDelta -= 2.5;
  } else if (fanModelId === 'arctic-p12') {
    coolerNoiseDelta -= 1.0;
  } else if (fanModelId === 'deepcool-fk120') {
    coolerNoiseDelta += 0.5;
  } else if (fanModelId === 'deepcool-mf120gt') {
    coolerNoiseDelta += 1.2;
  } else if (fanModelId === 'deepcool-rf120m') {
    coolerNoiseDelta -= 0.5;
  }

  // GPU heat plume impact on CPU:
  if (gpuId === 'r7-360') {
    cpuLoadTemp -= 2.0;
  } else if (gpuId === 'gtx-1650') {
    cpuLoadTemp -= 3.5;
  }

  // Top fan front-intake benefit:
  if (frontTop === 'intake') {
    cpuLoadTemp -= 3.5;
  }

  const cpuLoadFormatted = `${Math.round(cpuLoadTemp)}°C${cpuLoadTemp >= 88 ? ' (Throttle Warning)' : ''}`;

  // GPU Load Calculations:
  let gpuLoadFormatted = '';
  let gpuBehavior = '';
  let gpuAdvantage = '';
  let gpuTradeoff = '';

  if (gpuId === 'r7-360') {
    const r7T = speedProfile === 'silent' ? 66 : speedProfile === 'turbo' ? 56 : 61;
    gpuLoadFormatted = `${r7T}°C (Radeon R7 360 • 100W)`;
    gpuBehavior = 'Compact 100W Dual-Slot Thermal Dispersion: AMD Tobago architecture draws 100W via 6-pin PCIe plug. Direct rear evacuation with low upper-chamber turbulence.';
    gpuAdvantage = '100W Low Heat Footprint: Compact PCIe footprint leaves maximum volume for linear front-to-back chassis airflow';
    gpuTradeoff = '2GB GDDR5 VRAM: Tailored for display productivity, 1080p esports, and Linux UI, but cannot run large local LLM weights (requires 8GB+)';
  } else if (gpuId === 'rx-6600') {
    const rxT = speedProfile === 'silent' ? 68 : speedProfile === 'turbo' ? 57 : 63;
    gpuLoadFormatted = `${rxT}°C (Radeon RX 6600 • 132W)`;
    gpuBehavior = 'High-Efficiency RDNA 2 Flow: 132W TDP dual-fan axial cooling directly exhausts into the rear airflow tunnel with minimal upper-chassis spill.';
    gpuAdvantage = '8GB GDDR6 & 4.5x Compute Leap: Native PCIe 4.0 x8 on B660M DS3H, effortlessly driving 120Hz Full HD and local machine learning models';
    gpuTradeoff = '132W Moderate Power: Requires 1x 8-pin PCIe power lead from Corsair CV650 (650W has ample +400W headroom)';
  } else if (gpuId === 'rtx-4060') {
    const adaT = speedProfile === 'silent' ? 65 : speedProfile === 'turbo' ? 54 : 60;
    gpuLoadFormatted = `${adaT}°C (RTX 4060 • 115W Ultra-Cool)`;
    gpuBehavior = 'Ada Lovelace 115W Ultra-Efficiency: Draws only 115W under full load. Dual axial fans operate whisper-quiet, generating minimal convection heat into the MATREXX 40 chamber.';
    gpuAdvantage = '4th-Gen Tensor Cores & DLSS 3: 8GB VRAM with 24MB L2 cache, AV1 dual encoding, and hardware AI acceleration for developer inference';
    gpuTradeoff = 'PCIe 4.0 x8 Interface: Reaches peak potential on Gen4 B660M motherboards (100% matched to Gigabyte B660M DS3H)';
  } else if (gpuId === 'arc-a750') {
    const arcT = speedProfile === 'silent' ? 73 : speedProfile === 'turbo' ? 62 : 68;
    gpuLoadFormatted = `${arcT}°C (Intel Arc A750 • 225W)`;
    gpuBehavior = 'Xe-HPG 225W High-Density Thermal Plume: 256-bit memory bus with dual axial fans; benefits strongly from MATREXX 40 front mesh +52 CFM positive pressure.';
    gpuAdvantage = '512 GB/s Bandwidth & Intel Deep Link: Synergizes with Intel Core i5-12400 via hardware Deep Link and Resizable BAR for AV1 video compute';
    gpuTradeoff = '225W Higher Power Draw: Draws 225W load, fully supported by Corsair CV650W Bronze PSU but increases chamber ambient temp by +2.5°C';
  } else if (gpuId === 'gtx-1650') {
    const gtxT = speedProfile === 'silent' ? 62 : speedProfile === 'turbo' ? 53 : 58;
    gpuLoadFormatted = `${gtxT}°C (GTX 1650 • 75W Dual-Fan)`;
    gpuBehavior = '75W Low-Thermal Ingestion: The GTX 1650 draws minimal power directly from the PCIe slot with zero heat soak. Minimal warm air rises into the upper chamber, reducing CPU ambient air temperature by ~3.5°C.';
    gpuAdvantage = '75W Ultra-Low Power Draw: Generates minimal rising heat, keeping CPU cooler and upper chamber colder';
    gpuTradeoff = '4GB VRAM & No Tensor/RT Cores: Cannot load local LLMs (Llama 3 8B) or run hardware-accelerated OptiX rendering';
  } else {
    const rtxT = speedProfile === 'silent' ? 71 : speedProfile === 'turbo' ? 59 : 67;
    gpuLoadFormatted = `${rtxT}°C (RTX 3060 • 170W Triple-Fan)`;
    gpuBehavior = 'Triple-Fan Upward Airflow Dynamic: 3 axial fans draw fresh air from lower chamber and exhaust ~170W of heat upward through backplate cutouts into the top/rear exhaust stream.';
    gpuAdvantage = '12GB High-Speed GDDR6 VRAM: Ample memory buffer to load local AI models (Llama 3 8B, SDXL) with zero system RAM fallback';
    gpuTradeoff = '170W Thermal Wake: Generates noticeable rising thermal plume that benefits heavily from top/rear exhaust';
  }

  const cpuCoolerSummary = `${getCpuOptions().find(c => c.id === cpuId)?.shortName || 'i5-10400F'} + ${getCoolerOptions().find(c => c.id === coolerId)?.shortName || 'AG400'}`;
  const gpuSummary = gpuId === 'r7-360' ? 'Radeon R7 360 2GB' : gpuId === 'rx-6600' ? 'Radeon RX 6600 8GB' : gpuId === 'rtx-4060' ? 'RTX 4060 8GB' : gpuId === 'arc-a750' ? 'Intel Arc A750 8GB' : gpuId === 'gtx-1650' ? 'GTX 1650 4GB' : 'RTX 3060 12GB';

  if (layoutId === 'dual-chamber') {
    const intakeCfm: number = Math.round(105 * speedMultiplier);
    const exhaustCfm: number = Math.round(145 * speedMultiplier);
    const netCfm: number = intakeCfm - exhaustCfm;
    return {
      id: 'dual-chamber-report',
      title: `Dual-Chamber Layout (${gpuSummary} • ${cpuCoolerSummary})`,
      tagline: 'Side 2x 120mm Intake • Top 360mm Radiator Exhaust • Bottom Chimney Assist',
      conditionDescription:
        `Dual-chamber aesthetic showcase with ${gpuSummary} and ${cpuCoolerSummary}. Features separate rear power supply compartment and uninhibited glass viewing angle with negative-pressure bias.`,
      fanSetupLabel: `2x Side Intake • 3x Top Exhaust • 1x Rear Exhaust (${gpuSummary})`,
      speedProfileLabel: speedLabel,
      pressureType: 'Negative Airflow',
      netPressureCfm: netCfm,
      intakeCfm,
      exhaustCfm,
      acousticDba: Number((baseDba + coolerNoiseDelta + 2.4).toFixed(1)),
      acousticCategory: speedProfile === 'silent' ? 'Studio Quiet' : 'Moderate Flow',
      temperatures: {
        cpuLoad: cpuLoadFormatted,
        gpuLoad: gpuLoadFormatted,
        vrmTemp: '48°C',
        psuChamber: '32°C (Dual-Chamber rear isolated)'
      },
      advantages: [
        'Panoramic unobstructed tempered glass viewing from front and side',
        gpuAdvantage,
        'Huge 360mm top radiator support suitable for high-wattage liquid AIO loops',
        'Complete isolation of power supply cables in the second rear chamber'
      ],
      disadvantages: [
        'Negative pressure gradient pulls unfiltered dust in through rear panel cutouts',
        gpuTradeoff,
        'Significantly wider desk footprint (285mm wide vs 190mm on darkFlash Leo)',
        'Requires 6 to 9 total fans for optimal acoustic and thermal balance'
      ],
      gpuUpwardFlowBehavior: gpuBehavior,
      recommendedUseCases: [
        'High-end custom aesthetic workstations',
        'Liquid-cooled high-TDP processor systems',
        'Desk showcase builds with continuous dust cleaning'
      ],
      thermalTip:
        'Add bottom intake fans in dual-chamber chassis to convert the chamber from negative to positive pressure, preventing dust accumulation.'
    };
  }

  // DeepCool MATREXX 40 3FS Layout Calculations
  if (layoutId === 'matrexx-40') {
    const rearTopIntake: number = rearTop === 'intake' ? 38 : 0;
    const rearTopExhaust: number = rearTop === 'exhaust' ? 38 : 0;
    const frontTopIntake: number = frontTop === 'intake' ? 38 : 0;
    const frontTopExhaust: number = frontTop === 'exhaust' ? 38 : 0;

    const baseIntake: number = 104 + rearTopIntake + frontTopIntake;
    const baseExhaust: number = 52 + rearTopExhaust + frontTopExhaust;
    const intakeCfm: number = Math.round(baseIntake * speedMultiplier);
    const exhaustCfm: number = Math.round(baseExhaust * speedMultiplier);
    const netPressureCfm: number = intakeCfm - exhaustCfm;

    const activeTopFansCount: number = (rearTop !== 'off' ? 1 : 0) + (frontTop !== 'off' ? 1 : 0);
    const addedDba: number = activeTopFansCount === 0 ? 0 : activeTopFansCount === 1 ? 1.5 : 2.8;
    const finalDba: number = Math.max(16, Number((baseDba + coolerNoiseDelta + addedDba).toFixed(1)));

    return {
      id: 'matrexx-40-report',
      title: `DeepCool MATREXX 40 3FS Setup (${gpuSummary} • ${cpuCoolerSummary})`,
      tagline: 'Dual Front 120mm LED Intake • Rear 120mm LED Exhaust • Micro-ATX High Airflow',
      conditionDescription:
        `Factory 3FS setup featuring 2 front 120mm Tri-Color LED fans (Front Bottom + Front Middle) pulling pressurized air through the slotted geometric front mesh panel, directly cooling the ${cpuCoolerSummary} and ${gpuSummary}, with a rear 120mm exhaust fan. Generates +${netPressureCfm} CFM positive pressure for superior dust resistance.`,
      fanSetupLabel: `2x Front In • 1x Rear Exh • ${activeTopFansCount}x Top Fan(s) (${gpuSummary})`,
      speedProfileLabel: speedLabel,
      pressureType: netPressureCfm >= 30 ? 'Strong Positive' : 'Balanced Positive',
      netPressureCfm,
      intakeCfm,
      exhaustCfm,
      acousticDba: finalDba,
      acousticCategory: finalDba <= 23 ? 'Whisper Silent' : finalDba <= 28 ? 'Studio Quiet' : 'Moderate Flow',
      temperatures: {
        cpuLoad: cpuLoadFormatted,
        gpuLoad: gpuLoadFormatted,
        vrmTemp: '44°C',
        psuChamber: '31°C (MATREXX 40 isolated shroud)'
      },
      advantages: [
        'Pre-installed 3x 120mm Tri-Color LED fans provide instant out-of-the-box positive pressure',
        gpuAdvantage,
        'Front middle fan delivers direct uninhibited airflow to the Samsung 980 PRO PCIe 4.0 M.2 SSD and Gigabyte B660M VRMs',
        'Front bottom fan feeds directly into the lower 2TB HDD cage and Corsair CV650 power supply',
        'Compact Micro-ATX chassis footprint (400 x 215 x 431 mm) maximizes desk space'
      ],
      disadvantages: [
        gpuTradeoff,
        'Micro-ATX form factor limits expansion cards to 4 PCIe slots compared to full ATX',
        'Factory Tri-Color LED lighting operates at fixed multi-color spectrum (hardware static)'
      ],
      gpuUpwardFlowBehavior: gpuBehavior,
      recommendedUseCases: [
        'Full-stack web and mobile development (Angular, Flutter, Node.js)',
        'High-speed compilation workflows leveraging Alder Lake 6-core IPC and PCIe 4.0 NVMe',
        'Clean, low-maintenance office and bedroom setups needing strong dust rejection'
      ],
      thermalTip:
        'In the DeepCool MATREXX 40 3FS, the dual front fans provide ample positive airflow. Keep top fan slots passive or add a single rear-top exhaust for GPU heavy loads.'
    };
  }

  // darkFlash Leo ATX Layout Calculations
  const rearTopIntake: number = rearTop === 'intake' ? 40 : 0;
  const rearTopExhaust: number = rearTop === 'exhaust' ? 40 : 0;
  const frontTopIntake: number = frontTop === 'intake' ? 40 : 0;
  const frontTopExhaust: number = frontTop === 'exhaust' ? 40 : 0;

  const baseIntake: number = 145 + rearTopIntake + frontTopIntake;
  const baseExhaust: number = 55 + rearTopExhaust + frontTopExhaust;
  const intakeCfm: number = Math.round(baseIntake * speedMultiplier);
  const exhaustCfm: number = Math.round(baseExhaust * speedMultiplier);
  const netPressureCfm: number = intakeCfm - exhaustCfm;

  const activeTopFansCount: number = (rearTop !== 'off' ? 1 : 0) + (frontTop !== 'off' ? 1 : 0);
  const addedDba: number = activeTopFansCount === 0 ? 0 : activeTopFansCount === 1 ? 1.6 : 3.1;
  const finalDba: number = Math.max(16, Number((baseDba + coolerNoiseDelta + addedDba).toFixed(1)));

  let acousticCategory: 'Whisper Silent' | 'Studio Quiet' | 'Moderate Flow' | 'High Performance Audible' = 'Studio Quiet';
  if (finalDba < 21) {
    acousticCategory = 'Whisper Silent';
  } else if (finalDba <= 27) {
    acousticCategory = 'Studio Quiet';
  } else if (finalDba <= 33) {
    acousticCategory = 'Moderate Flow';
  } else {
    acousticCategory = 'High Performance Audible';
  }

  let pressureType: 'Strong Positive' | 'Balanced Positive' | 'Neutral Airflow' | 'Negative Airflow' = 'Balanced Positive';
  if (netPressureCfm >= 40) {
    pressureType = 'Strong Positive';
  } else if (netPressureCfm > 0) {
    pressureType = 'Balanced Positive';
  } else if (netPressureCfm === 0) {
    pressureType = 'Neutral Airflow';
  } else {
    pressureType = 'Negative Airflow';
  }

  // HYBRID SETUP: Top-Front Intake + Top-Rear Exhaust
  if (frontTop === 'intake' && rearTop === 'exhaust') {
    return {
      id: 'leo-hybrid-top-fans',
      title: `Hybrid Push-Pull: Top-Front In & Top-Rear Out (${gpuSummary})`,
      tagline: `Active Cold Air Funnel to ${cpuCoolerSummary} • High-Velocity Rear Plume Evacuation`,
      conditionDescription:
        `Highly optimized aerodynamic balance with ${gpuSummary} and ${cpuCoolerSummary}. Top-Front intake feeds cool ambient air directly into the CPU heatsink, while Top-Rear exhaust extracts heat rising from the graphics card.`,
      fanSetupLabel: `3x Front In • 1x Top-Front In • 1x Top-Rear Exh • 1x Rear Exh (${gpuSummary})`,
      speedProfileLabel: speedLabel,
      pressureType,
      netPressureCfm,
      intakeCfm,
      exhaustCfm,
      acousticDba: finalDba,
      acousticCategory,
      temperatures: {
        cpuLoad: cpuLoadFormatted,
        gpuLoad: gpuLoadFormatted,
        vrmTemp: '43°C (Active downdraft cooling)',
        psuChamber: '31°C (Lower shroud intake isolated)'
      },
      advantages: [
        `Direct ambient cold air injection dropping CPU temps by ~3°C to 4°C into ${cpuCoolerSummary}`,
        gpuAdvantage,
        'Top-Rear exhaust instantly captures rising graphics card heat wake before it touches CPU',
        'Vigorously maintains positive pressure (+90 CFM), completely preventing dust accumulation'
      ],
      disadvantages: [
        'Top-Front intake relies on the top magnetic mesh filter which requires regular cleaning',
        gpuTradeoff,
        'Slightly higher acoustic profile due to 2 additional top spinning fans'
      ],
      gpuUpwardFlowBehavior: gpuBehavior,
      recommendedUseCases: [
        'Heavy multi-threaded code compilation (Rust, Angular, Node)',
        'Local AI & LLM model training and continuous inference',
        'High thermal environments / hot climate summer days'
      ],
      thermalTip:
        'Hybrid push-pull is the highest-performing thermal setup for the darkFlash Leo. Ensure the front-top fan is oriented facing DOWN (intake) and rear-top facing UP (exhaust).'
    };
  }

  // DUAL TOP EXHAUST
  if (frontTop === 'exhaust' && rearTop === 'exhaust') {
    return {
      id: 'leo-dual-top-exhaust',
      title: `Dual Top Exhaust: Maximum Chimney Evacuation (${gpuSummary})`,
      tagline: `High-Velocity Thermal Purge • Enhanced Exhaust for ${gpuSummary}`,
      conditionDescription:
        `Maximum volumetric air extraction with ${gpuSummary} and ${cpuCoolerSummary}. Both top fans spin as exhaust, creating an aggressive upward convective chimney draft.`,
      fanSetupLabel: `3x Front Intake • 2x Top Exhaust • 1x Rear Exhaust (${gpuSummary})`,
      speedProfileLabel: speedLabel,
      pressureType,
      netPressureCfm,
      intakeCfm,
      exhaustCfm,
      acousticDba: finalDba,
      acousticCategory,
      temperatures: {
        cpuLoad: cpuLoadFormatted,
        gpuLoad: gpuLoadFormatted,
        vrmTemp: '47°C',
        psuChamber: '32°C'
      },
      advantages: [
        'Massive exhaust capacity rapidly clears heavy GPU heat plumes from the chassis',
        gpuAdvantage,
        'Prevents heat buildup in the upper motherboard VRM heatsinks',
        'Balanced positive pressure remains dust-free (+10 CFM net)'
      ],
      disadvantages: [
        'Top-Front exhaust fan slightly robs cool intake air from the front fan before reaching CPU',
        gpuTradeoff,
        'Highest acoustic signature with 6 total fans spinning at full RPM'
      ],
      gpuUpwardFlowBehavior: gpuBehavior,
      recommendedUseCases: [
        'Sustained 100% GPU rendering (Blender Cycles, Premiere, DaVinci)',
        'Heavy 4K gaming with maximum power dissipation',
        'Stress-test stability benchmarking'
      ],
      thermalTip:
        'If CPU temperatures are higher than desired, switch the Top-Front fan to Intake or Off to let front intake flow directly into the tower cooler.'
    };
  }

  // REAR-TOP EXHAUST ONLY
  if (rearTop === 'exhaust' && frontTop === 'off') {
    return {
      id: 'leo-rear-top-exhaust',
      title: `Rear-Top Exhaust Only: Plume Evacuation (${gpuSummary})`,
      tagline: `Targeted Exhaust Above ${cpuCoolerSummary} • Passive Front-Top Mesh`,
      conditionDescription:
        `Targeted thermal evacuation setup with ${gpuSummary} and ${cpuCoolerSummary}. Adds a single top fan in the rear slot above the CPU cooler and GPU exhaust zone, preserving strong positive pressure.`,
      fanSetupLabel: `3x Front Intake • 1x Top-Rear Exhaust • 1x Rear Exhaust (${gpuSummary})`,
      speedProfileLabel: speedLabel,
      pressureType,
      netPressureCfm,
      intakeCfm,
      exhaustCfm,
      acousticDba: finalDba,
      acousticCategory,
      temperatures: {
        cpuLoad: cpuLoadFormatted,
        gpuLoad: gpuLoadFormatted,
        vrmTemp: '46°C',
        psuChamber: '32°C'
      },
      advantages: [
        'Directly exhausts heat rising from GPU without disrupting front-to-back wind tunnel',
        gpuAdvantage,
        'Preserves strong positive pressure (+50 CFM net), repelling dust completely',
        'Very quiet acoustic profile with only 5 fans running'
      ],
      disadvantages: [
        'Top-Front slot remains passive; some heat can linger near RAM under extreme loads',
        gpuTradeoff
      ],
      gpuUpwardFlowBehavior: gpuBehavior,
      recommendedUseCases: [
        'Balanced daily software engineering & compiling',
        'Full-stack development with Docker containers',
        'Silent office environments'
      ],
      thermalTip:
        'Rear-top exhaust is the most cost-effective and whisper-quiet upgrade for the darkFlash Leo. It extracts GPU heat without robbing CPU intake airflow.'
    };
  }

  // DUAL TOP INTAKE
  if (frontTop === 'intake' && rearTop === 'intake') {
    return {
      id: 'leo-dual-top-intake',
      title: `Dual Top Intake: Ultra Positive Pressure Downdraft (${gpuSummary})`,
      tagline: `Maximum Dust Repulsion • Cold Downdraft into ${cpuCoolerSummary}`,
      conditionDescription:
        `Maximum positive pressure configuration with ${gpuSummary} and ${cpuCoolerSummary}. Both top fans push cold ambient air down into the motherboard, forcing air out every rear and side gap.`,
      fanSetupLabel: `3x Front Intake • 2x Top Intake • 1x Rear Exhaust (${gpuSummary})`,
      speedProfileLabel: speedLabel,
      pressureType: 'Strong Positive',
      netPressureCfm,
      intakeCfm,
      exhaustCfm,
      acousticDba: finalDba,
      acousticCategory,
      temperatures: {
        cpuLoad: cpuLoadFormatted,
        gpuLoad: gpuLoadFormatted,
        vrmTemp: '41°C (Direct cool downdraft)',
        psuChamber: '30°C'
      },
      advantages: [
        'Ultra-strong positive pressure (+170 CFM net) completely locks out dust ingress',
        gpuAdvantage,
        'Keeps motherboard VRM power phases exceptionally cold',
        'Cold downdraft directly feeds CPU heatsink from above'
      ],
      disadvantages: [
        'Fights natural thermal convection (hot air naturally rises, top fans push it back down)',
        gpuTradeoff,
        'Forces single 120mm rear exhaust fan to evacuate all heated air'
      ],
      gpuUpwardFlowBehavior: gpuBehavior,
      recommendedUseCases: [
        'Extremely dusty rooms / environments with pets',
        'Motherboard VRM overclocking stress testing',
        'Low-exhaust acoustic setups'
      ],
      thermalTip:
        'Dual top intake is great for dust immunity, but for lowest overall GPU temperatures, hybrid push-pull is superior.'
    };
  }

  // DEFAULT STOCK SETUP: 0 Top Fans (Passive Mesh)
  return {
    id: 'leo-stock-report',
    title: `Stock Build: 3x Front Intake + 1x Rear Exhaust (${gpuSummary})`,
    tagline: `Linear Wind Tunnel • Passive Top Magnetic Mesh • ${cpuCoolerSummary}`,
    conditionDescription:
      `Baseline darkFlash Leo configuration with ${gpuSummary} and ${cpuCoolerSummary}. Straight horizontal wind tunnel pulls cold air from front hex mesh through the CPU heatsink directly out the rear exhaust fan. Top magnetic mesh acts as a passive natural convection vent.`,
    fanSetupLabel: `3x Front In • 0x Top Fans • 1x Rear Exh (${gpuSummary})`,
    speedProfileLabel: speedLabel,
    pressureType,
    netPressureCfm,
    intakeCfm,
    exhaustCfm,
    acousticDba: finalDba,
    acousticCategory,
    temperatures: {
      cpuLoad: cpuLoadFormatted,
      gpuLoad: gpuLoadFormatted,
      vrmTemp: '49°C',
      psuChamber: '33°C'
    },
    advantages: [
      'Linear wind tunnel provides clean horizontal flow directly through CPU heatsink',
      gpuAdvantage,
      'Strong positive pressure (+90 CFM net) ensures dust immunity through front filter',
      'Simplest cable management and lowest acoustic noise floor (only 4 fans total)',
      'Zero top fan motor resonance'
    ],
    disadvantages: [
      'Heat rising from GPU relies purely on passive convection to escape top mesh',
      gpuTradeoff,
      'Under sustained multi-hour rendering, heat can warm the upper chassis slightly'
    ],
    gpuUpwardFlowBehavior: gpuBehavior,
    recommendedUseCases: [
      'Daily software development, web browsing, and code editing',
      'Full-stack development with Node.js and Docker',
      'Quiet bedroom or studio workstation operation'
    ],
    thermalTip:
      'This stock 3-in / 1-out configuration is already exceptionally well-engineered for the darkFlash Leo. Adding a single rear-top exhaust fan is the ideal next step if GPU load increases.'
  };
}

export function getComponentCondition(
  componentId: string,
  rearTop: TopFanDirection = 'off',
  frontTop: TopFanDirection = 'off',
  speedProfile: FanSpeedProfile = 'balanced',
  layoutId: AirflowLayoutId = 'standard-mesh'
): ComponentConditionDetail {
  const report: AirflowConditionReport = getConditionReport(rearTop, frontTop, speedProfile, layoutId);

  let speedMultiplier: number = 1.0;
  if (speedProfile === 'silent') {
    speedMultiplier = 0.65;
  } else if (speedProfile === 'turbo') {
    speedMultiplier = 1.45;
  }

  switch (componentId) {
    case 'gpu':
      return {
        id: 'gpu',
        name: 'NVIDIA GeForce RTX 3060 12GB (Triple Axial Fans)',
        category: 'Graphics Processing Unit (Triple-Fan Upward Airflow)',
        icon: 'fa-gamepad',
        statusBadge: rearTop === 'exhaust' ? 'Vertical Plume Interception' : 'Active Upward Thermal Flow',
        statusType: 'optimal',
        temperature: report.temperatures.gpuLoad,
        conditionSummary:
          'The 3 axial cooling fans draw cool pressurized air from the lower chamber and propel heated exhaust vertically upward through the open fin stack and backplate cutout.',
        thermalRole:
          'Triple fans ingest air across the full length of the card, projecting rising thermal discharge into the upper chamber.',
        airflowInteraction:
          `Supplied with 48 CFM cold intake directly from Front Fan #2. Heated air exhausts upward toward the chassis roof. ${rearTop === 'exhaust' ? 'The Top-Rear exhaust fan captures the rising plume immediately, expelling it through the ceiling.' : 'Upward plume escapes through the top magnetic mesh via thermal buoyancy and rear fan draw.'}`,
        currentImpact:
          `Operating at ${report.temperatures.gpuLoad} under full load. ${rearTop === 'exhaust' ? 'Top-Rear exhaust reduces heat recirculation in the upper chamber by >65%.' : 'Passive top mesh allows gradual upward convective escape.'}`,
        metrics: [
          { label: 'Core Load Temp', value: report.temperatures.gpuLoad, hint: 'Sustained gaming/render' },
          { label: 'Fan Configuration', value: '3x Axial Fans (Upward Flow)', hint: 'Direct heatsink pass-through' },
          { label: 'Intake Supply', value: `${Math.round(48 * speedMultiplier)} CFM`, hint: 'Direct from Front Fan #2' },
          { label: 'VRAM Buffer', value: '12 GB GDDR6', hint: '100% active cooling' }
        ]
      };

    case 'ram': {
      const isRamDowndraft: boolean = frontTop === 'intake';
      const ramTemp: string = isRamDowndraft ? '32°C (Downdraft Cooled)' : '37°C';
      return {
        id: 'ram',
        name: '32GB (2x 16GB) Dual-Channel DDR4-3200',
        category: 'System Memory (Dual-Channel Kit)',
        icon: 'fa-memory',
        statusBadge: isRamDowndraft ? 'Supercharged Downdraft Cooled' : 'Direct Inflow Path',
        statusType: 'optimal',
        temperature: ramTemp,
        conditionSummary:
          'Mounted in high-priority slots A2/B2, positioned directly in the high-velocity intake channel between Front Fan #1 and the AG400 tower cooler.',
        thermalRole:
          'Memory heatspreaders transfer heat to incoming cold front intake air, ensuring zero thermal drift during intensive memory tasks.',
        airflowInteraction:
          `Receives direct laminar airflow from Front Fan #1. ${isRamDowndraft ? 'Top-Front fan set to Intake washes both sticks in a continuous vertical downdraft of cool ambient air.' : 'Horizontal intake stream flows across modules toward the CPU cooler push fan.'}`,
        currentImpact:
          isRamDowndraft
            ? 'Top-Front intake downdraft drops RAM operating temperatures by ~5°C, ensuring rock-solid stability during heavy memory caching.'
            : 'Standard linear front airflow keeps memory running comfortably at ~37°C.',
        metrics: [
          { label: 'Operating Temp', value: ramTemp, hint: 'High-speed load' },
          { label: 'Configuration', value: '32GB Dual-Channel (3200 MHz)', hint: '2x 16GB Modules' },
          { label: 'Cooling Dynamic', value: isRamDowndraft ? 'Dual Vector (Top + Front Inflow)' : 'Front Linear Stream', hint: 'Thermal protection' },
          { label: 'Stability Index', value: '100% Stable (Zero Drift)', hint: 'Continuous active wash' }
        ]
      };
    }

    case 'vrm':
      return {
        id: 'vrm',
        name: 'Extended Aluminum VRM Heatsinks & Motherboard',
        category: 'Motherboard Power Delivery',
        icon: 'fa-chess-board',
        statusBadge: 'Phase Power Protected',
        statusType: 'optimal',
        temperature: report.temperatures.vrmTemp,
        conditionSummary:
          'Heavy-gauge aluminum heatsinks dissipate heat from the MOSFET power stages and chokes feeding the LGA 1200 CPU socket.',
        thermalRole:
          'Absorbs power conversion heat and transfers it to the CPU cooler wake and upper chassis exhaust currents.',
        airflowInteraction:
          'Cooled by the secondary turbulent draft from the AG400 push fan and proximity to the rear 120mm exhaust fan.',
        currentImpact:
          `Operating at ${report.temperatures.vrmTemp}. High positive pressure maintains continuous air exchange over all motherboard surface traces.`,
        metrics: [
          { label: 'VRM Temp', value: report.temperatures.vrmTemp, hint: 'Power delivery load' },
          { label: 'Heatsink Material', value: 'Extended Aluminum', hint: 'High surface area' },
          { label: 'Boost Headroom', value: '65W+ Sustained', hint: 'Zero power throttling' },
          { label: 'Socket Support', value: 'Intel LGA 1200', hint: 'B460/B560 Chipset' }
        ]
      };

    case 'psu':
      return {
        id: 'psu',
        name: '750W 80 Plus High-Efficiency Power Supply',
        category: 'Power Supply & Dedicated Lower Tunnel',
        icon: 'fa-bolt',
        statusBadge: 'Thermally Isolated Tunnel',
        statusType: 'optimal',
        temperature: report.temperatures.psuChamber,
        conditionSummary:
          'Enclosed inside the darkFlash Leo full-length bottom steel shroud, operating in an independent isolated thermal chamber.',
        thermalRole:
          'Keeps power conversion heat completely separated from the CPU and GPU chamber, maintaining thermal stability.',
        airflowInteraction:
          'Dual intake pathways: draws cool floor air through the bottom removable dust filter, while Front Fan #3 forces fresh ambient air directly into the shroud through the forward cutout opening.',
        currentImpact:
          `Operating at ${report.temperatures.psuChamber}. 750W headroom ensures the unit operates within its peak 50% efficiency curve with near-silent fan operation.`,
        metrics: [
          { label: 'Chamber Temp', value: report.temperatures.psuChamber, hint: 'Isolated tunnel' },
          { label: 'Continuous Power', value: '750 Watts 80+', hint: 'Continuous delivery' },
          { label: 'Intake Channels', value: 'Front Fan #3 + Underside', hint: 'Dual cold stream' },
          { label: 'Thermal Isolation', value: 'Full Steel Shroud', hint: 'Zero heat leak to GPU' }
        ]
      };

    case 'nvme':
      return {
        id: 'nvme',
        name: '1TB High-Speed NVMe M.2 SSD',
        category: 'High-Performance PCIe Storage',
        icon: 'fa-hard-drive',
        statusBadge: 'Fast PCIe Gen3 Speeds',
        statusType: 'optimal',
        temperature: '37°C',
        conditionSummary:
          'Installed in the primary M.2 slot between the CPU socket and primary PCIe x16 slot, shielded by motherboard aluminum heatsink armor.',
        thermalRole:
          'Transfers PCIe flash controller heat to the incoming intake stream from Front Fan #2.',
        airflowInteraction:
          'Directly in line with the laminar cold inflow from Front Fan #2, preventing NAND and controller thermal throttling.',
        currentImpact:
          'Maintains 37°C operating temperature; allows sustained sequential read speeds up to 3,500 MB/s during large project compiling.',
        metrics: [
          { label: 'Operating Temp', value: '37°C', hint: 'Frosty NVMe' },
          { label: 'Read Speed', value: 'Up to 3,500 MB/s', hint: 'PCIe Gen3 x4' },
          { label: 'Throttling Margin', value: '100% Thermal Headroom', hint: 'No throttle under load' },
          { label: 'Thermal Armor', value: 'Aluminum M.2 Shield', hint: 'Direct motherboard cooling' }
        ]
      };

    case 'hdd-bay':
      return {
        id: 'hdd-bay',
        name: '3.5" HDD & 2.5" SSD Modular Drive Cage',
        category: 'Internal Storage Bay (Lower Shroud)',
        icon: 'fa-database',
        statusBadge: 'Direct Inflow Cooled',
        statusType: 'optimal',
        temperature: '29°C',
        conditionSummary:
          'Steel drive caddy located inside the lower shroud forward of the power supply.',
        thermalRole:
          'Protects mechanical hard drives and SATA SSDs from mechanical shock and heat accumulation.',
        airflowInteraction:
          'Front Fan #3 blows directly through the open shroud cutout across the drive cages before air reaches the PSU intake.',
        currentImpact:
          'Operating at a cool 29°C, extending spindle motor and flash memory longevity.',
        metrics: [
          { label: 'Drive Bay Temp', value: '29°C', hint: 'Ambient shroud temp' },
          { label: 'Direct Feed', value: 'Front Fan #3 Cutout', hint: 'High-volume airflow' },
          { label: 'Drive Capacity', value: '2x 3.5" / 2.5" Drives', hint: 'Toolless trays' },
          { label: 'Location', value: 'Lower Shroud Chamber', hint: 'Isolated from GPU heat' }
        ]
      };

    case 'front-fan-1':
      return {
        id: 'front-fan-1',
        name: 'Front Fan 1 (Top 120mm PWM Intake)',
        category: 'Chassis Intake Array',
        icon: 'fa-fan',
        statusBadge: 'High-Volume Cold Intake',
        statusType: 'active',
        temperature: '25°C (Ambient Room Air)',
        conditionSummary:
          'Draws fresh ambient air through the top section of the darkFlash Leo faceted iron-mesh front panel.',
        thermalRole:
          'Supplies fresh unheated air directly to the DeepCool AG400 CPU cooler push fan and DDR4 memory modules.',
        airflowInteraction:
          `Delivers ${Math.round(48 * speedMultiplier)} CFM. ${frontTop === 'intake' ? 'Synergizes with the Top-Front intake fan to flood the CPU socket area with cool air.' : frontTop === 'exhaust' ? 'A small portion of air is captured by the Top-Front exhaust fan.' : '100% of air flows horizontally into the AG400 tower cooler.'}`,
        currentImpact:
          `Spinning at ${Math.round(1250 * speedMultiplier)} RPM delivering ${Math.round(48 * speedMultiplier)} CFM with low 22 dB(A) acoustic output.`,
        metrics: [
          { label: 'Air Volume', value: `${Math.round(48 * speedMultiplier)} CFM`, hint: 'Direct intake' },
          { label: 'Rotational Speed', value: `${Math.round(1250 * speedMultiplier)} RPM`, hint: 'PWM controlled' },
          { label: 'Noise Rating', value: '22.0 dB(A)', hint: 'Low acoustic turbulence' },
          { label: 'Primary Target', value: 'DeepCool AG400 & RAM', hint: 'Direct straight feed' }
        ]
      };

    case 'front-fan-2':
      return {
        id: 'front-fan-2',
        name: 'Front Fan 2 (Middle 120mm PWM Intake)',
        category: 'Chassis Intake Array',
        icon: 'fa-fan',
        statusBadge: 'GPU Direct Cold Intake',
        statusType: 'active',
        temperature: '25°C (Ambient Room Air)',
        conditionSummary:
          'Center intake fan aligned perfectly with the PCIe graphics card slot and motherboard chipset.',
        thermalRole:
          'Provides a continuous high-pressure cold air cushion for the 3 axial fans on the RTX 3060 graphics card.',
        airflowInteraction:
          `Forces ${Math.round(48 * speedMultiplier)} CFM across the graphics card shroud, feeding fresh air into the GPU heatsink.`,
        currentImpact:
          'Prevents GPU fans from ingesting pre-warmed recirculating internal air.',
        metrics: [
          { label: 'Air Volume', value: `${Math.round(48 * speedMultiplier)} CFM`, hint: 'Direct GPU stream' },
          { label: 'Rotational Speed', value: `${Math.round(1250 * speedMultiplier)} RPM`, hint: 'PWM dynamic curve' },
          { label: 'Noise Rating', value: '22.0 dB(A)', hint: 'Quiet operation' },
          { label: 'Primary Target', value: 'RTX 3060 Triple Fans', hint: 'Full card length feed' }
        ]
      };

    case 'front-fan-3':
      return {
        id: 'front-fan-3',
        name: 'Front Fan 3 (Bottom 120mm Dual-Zone Intake)',
        category: 'Chassis Dual-Zone Intake Array',
        icon: 'fa-fan',
        statusBadge: 'Dual-Zone Airway Split',
        statusType: 'active',
        temperature: '25°C (Ambient Room Air)',
        conditionSummary:
          'Lower 120mm intake fan positioned across the bottom of the iron mesh, spanning both the PCIe zone and the PSU shroud cutout.',
        thermalRole:
          'Dual thermal duty: 50% of airflow cools the lower motherboard and GPU underside; 50% injects pressurized air into the PSU and HDD chamber.',
        airflowInteraction:
          `Splits ${Math.round(48 * speedMultiplier)} CFM between the PCIe compartment and the lower shroud tunnel cutout.`,
        currentImpact:
          'Unique darkFlash Leo shroud opening allows active cooling of drives and power supply without stealing air from the GPU.',
        metrics: [
          { label: 'Air Volume', value: `${Math.round(48 * speedMultiplier)} CFM`, hint: 'Total lower intake' },
          { label: 'Airflow Split', value: '50% PCIe / 50% PSU Shroud', hint: 'Dual-zone cooling' },
          { label: 'Rotational Speed', value: `${Math.round(1250 * speedMultiplier)} RPM`, hint: 'PWM controlled' },
          { label: 'Primary Target', value: 'PSU Shroud & GPU Underside', hint: 'Tunnel injection' }
        ]
      };

    case 'rear-fan-1':
      return {
        id: 'rear-fan-1',
        name: 'Rear 120mm PWM Exhaust Fan',
        category: 'Chassis Exhaust Array',
        icon: 'fa-fan',
        statusBadge: 'Primary Horizontal Exhaust',
        statusType: 'active',
        temperature: '39°C – 44°C (Exhaust Wake)',
        conditionSummary:
          '120mm PWM exhaust fan installed on the rear honeycomb grille directly behind the DeepCool AG400 CPU cooler.',
        thermalRole:
          'Evacuates heated air exiting the CPU cooler tower fins and upper GPU thermal wake out the back of the case.',
        airflowInteraction:
          `Evacuates ${Math.round(55 * speedMultiplier)} CFM. Horizontally aligned with the AG400 tower fan to minimize turbulence.`,
        currentImpact:
          'Forms the primary exit path for CPU heat dissipation, preventing warm air accumulation inside the chassis.',
        metrics: [
          { label: 'Exhaust Volume', value: `${Math.round(55 * speedMultiplier)} CFM`, hint: 'High static flow' },
          { label: 'Rotational Speed', value: `${Math.round(1300 * speedMultiplier)} RPM`, hint: 'Synchronized PWM' },
          { label: 'Noise Rating', value: '23.0 dB(A)', hint: 'Low acoustic drone' },
          { label: 'Alignment', value: 'Direct In-Line with AG400', hint: 'Zero boundary stall' }
        ]
      };

    case 'leo-top-fan-1': {
      const isExhaust: boolean = rearTop === 'exhaust';
      const isIntake: boolean = rearTop === 'intake';
      return {
        id: 'leo-top-fan-1',
        name: 'Top Fan Slot 1 (Rear-Top 120mm Mount)',
        category: 'Chassis Ceiling Mount (Above CPU Wake & GPU Plume)',
        icon: 'fa-fan',
        statusBadge: isExhaust ? 'Active Plume Evacuation ↑' : isIntake ? 'Active Downdraft Inflow ↓' : 'Passive Magnetic Mesh',
        statusType: isExhaust || isIntake ? 'active' : 'good',
        temperature: isExhaust ? '42°C (GPU Exhaust Plume)' : isIntake ? '25°C (Cool Inflow)' : '35°C (Convective Rise)',
        conditionSummary:
          'Positioned in the chassis ceiling directly above the CPU cooler and the RTX 3060 rear heat dissipation zone.',
        thermalRole:
          isExhaust
            ? 'Intercepts and expels the hot upward thermal plume from the GPU and CPU cooler wake.'
            : isIntake
              ? 'Injects cold ambient air downward behind the CPU cooler.'
              : 'Acts as a passive exhaust path via natural thermal convection under positive pressure.',
        airflowInteraction:
          isExhaust
            ? `Draws ${Math.round(40 * speedMultiplier)} CFM upward through the magnetic dust filter, preventing upper chamber heat recirculation.`
            : isIntake
              ? `Injects ${Math.round(40 * speedMultiplier)} CFM of downward intake into the rear motherboard area.`
              : 'Passive honeycomb mesh allows hot air to slowly rise out.',
        currentImpact:
          isExhaust
            ? 'Lowers CPU delta-T by ~4°C by directly evacuating the upward rising GPU exhaust plume.'
            : isIntake
              ? 'Increases chamber positive pressure to +170 CFM; forces high air dispersion.'
              : 'Stock passive state: zero fan noise, gentle convective outflow.',
        metrics: [
          { label: 'Configured State', value: rearTop.toUpperCase(), hint: 'Active direction' },
          { label: 'Air Volume', value: rearTop !== 'off' ? `${Math.round(40 * speedMultiplier)} CFM` : 'Passive Convection', hint: 'Slot 1 airflow' },
          { label: 'Position', value: 'Above CPU & GPU Wake', hint: 'Top-Rear chassis mount' },
          { label: 'Dust Protection', value: 'Top Magnetic Filter', hint: 'Removable washable mesh' }
        ]
      };
    }

    case 'leo-top-fan-2': {
      const isExhaust: boolean = frontTop === 'exhaust';
      const isIntake: boolean = frontTop === 'intake';
      return {
        id: 'leo-top-fan-2',
        name: 'Top Fan Slot 2 (Front-Top 120mm Mount)',
        category: 'Chassis Ceiling Mount (Above RAM & AG400 Intake)',
        icon: 'fa-fan',
        statusBadge: isIntake ? 'Direct AG400 Cold Feed ↓' : isExhaust ? 'Chimney Exhaust ↑' : 'Passive Magnetic Mesh',
        statusType: isExhaust || isIntake ? 'active' : 'good',
        temperature: isIntake ? '25°C (Cool Inflow)' : isExhaust ? '38°C (Heated Exhaust)' : '31°C (Passive Rise)',
        conditionSummary:
          'Positioned in the chassis ceiling directly forward of the CPU cooler, above the 32GB DDR4 RAM and DeepCool AG400 intake fan.',
        thermalRole:
          isIntake
            ? 'Acts as a supplementary cold air funnel feeding room-temperature air directly into the CPU cooler push fan.'
            : isExhaust
              ? 'Expels upper air upward in a dual-chimney configuration.'
              : 'Passive mesh allowing horizontal front intake air to flow unhindered.',
        airflowInteraction:
          isIntake
            ? `Injects ${Math.round(40 * speedMultiplier)} CFM of fresh air downward over the RAM and into the AG400 push fan.`
            : isExhaust
              ? `Exhausts ${Math.round(40 * speedMultiplier)} CFM upward; requires tuning to avoid stealing front intake air.`
              : 'Passive slot: Front Fan #1 intake is 100% preserved for the CPU cooler.',
        currentImpact:
          isIntake
            ? 'Enthusiast Hybrid setup: drops CPU load temperature by 3°C–4°C and cools RAM modules by 5°C.'
            : isExhaust
              ? 'Maximizes total chassis exhaust CFM (6-fan array).'
              : 'Prevents intake scavenging from Front Fan #1.',
        metrics: [
          { label: 'Configured State', value: frontTop.toUpperCase(), hint: 'Active direction' },
          { label: 'Air Volume', value: frontTop !== 'off' ? `${Math.round(40 * speedMultiplier)} CFM` : 'Passive Mesh', hint: 'Slot 2 airflow' },
          { label: 'Position', value: 'Above RAM & AG400 Push Fan', hint: 'Top-Front chassis mount' },
          { label: 'Dust Protection', value: 'Top Magnetic Filter', hint: 'Removable washable mesh' }
        ]
      };
    }

    case 'case':
      return {
        id: 'case',
        name: 'darkFlash Leo ATX Mid-Tower Chassis',
        category: 'Chassis & Filtration Architecture',
        icon: 'fa-cube',
        statusBadge: report.pressureType,
        statusType: 'optimal',
        conditionSummary:
          'Mid-tower enclosure (349 x 190 x 430 mm) engineered with faceted Carbon Armor iron-mesh front, edge-to-edge tempered glass side, and full-length PSU shroud.',
        thermalRole:
          'Defines the aerodynamic boundaries, isolating power supply heat while channeling 145+ CFM of intake through the motherboard chamber.',
        airflowInteraction:
          `Generates ${report.netPressureCfm > 0 ? '+' : ''}${report.netPressureCfm} CFM net pressure gradient. Total Intake: ${report.intakeCfm} CFM, Total Exhaust: ${report.exhaustCfm} CFM.`,
        currentImpact:
          `Strong positive pressure (+${report.netPressureCfm} CFM) ensures dust is actively pushed outward through non-filtered gaps.`,
        metrics: [
          { label: 'Chassis Dimensions', value: '349 x 190 x 430 mm', hint: 'Proportion 1 : 1.232' },
          { label: 'Chamber Pressure', value: `${report.netPressureCfm > 0 ? '+' : ''}${report.netPressureCfm} CFM`, hint: report.pressureType },
          { label: 'Acoustics', value: `${report.acousticDba} dB(A)`, hint: report.acousticCategory },
          { label: 'Filter Armor', value: 'Top Magnetic + Front Mesh', hint: 'Full coverage' }
        ]
      };

    default:
      return {
        id: 'cpu',
        name: 'DeepCool AG400 Single-Tower CPU Cooler & Intel i5-10400F',
        category: 'CPU Cooling Assembly & LGA 1200 Socket',
        icon: 'fa-microchip',
        statusBadge: frontTop === 'intake' ? 'Supercharged Direct Inflow' : rearTop === 'exhaust' ? 'Optimal Plume Evacuation' : 'Balanced Linear Flow',
        statusType: 'optimal',
        temperature: report.temperatures.cpuLoad,
        conditionSummary:
          'Direct front-to-back laminar heat dissipation through 4 copper direct-touch heatpipes and dense matrix aluminum fin stack.',
        thermalRole:
          'Disperses heat from the 65W+ Intel Core i5-10400F processor directly into the rear exhaust path.',
        airflowInteraction:
          `Receives ${Math.round(48 * speedMultiplier)} CFM from Front Fan #1. ${frontTop === 'intake' ? 'Top-Front intake dumps an additional +40 CFM of cold ambient air directly into the tower push fan.' : 'Fin wake is drawn directly out the rear 120mm exhaust fan.'}`,
        currentImpact:
          `Running at ${report.temperatures.cpuLoad} under sustained all-core load. ${frontTop === 'intake' ? 'Top-Front intake drops load temperature by ~3°C to 4°C with zero thermal throttling.' : 'Positive pressure provides clean dust-free operation.'}`,
        metrics: [
          { label: 'Core Load Temp', value: report.temperatures.cpuLoad, hint: 'Compile / Render load' },
          { label: 'Cooler Airflow', value: frontTop === 'intake' ? `${Math.round(88 * speedMultiplier)} CFM (Front + Top)` : `${Math.round(48 * speedMultiplier)} CFM`, hint: 'High static pressure' },
          { label: 'Heatpipe Matrix', value: '4x Direct-Touch Copper', hint: 'Balanced heat distribution' },
          { label: 'Acoustic Signature', value: speedProfile === 'silent' ? '18 dB(A) • Whisper' : speedProfile === 'turbo' ? '31 dB(A)' : '24 dB(A)', hint: 'Quiet PWM curve' }
        ]
      };
  }
}
