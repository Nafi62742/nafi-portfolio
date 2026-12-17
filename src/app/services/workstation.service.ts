import { Injectable, computed, signal } from '@angular/core';

import {
  AirflowConditionReport,
  AirflowLayout,
  AirflowLayoutId,
  CaseFanNode,
  ComponentConditionDetail,
  CpuCoolerId,
  CpuCoolerOptionConfig,
  CpuModelId,
  CpuOptionConfig,
  CustomizationTradeoffAnalysis,
  FanModelConfig,
  FanModelId,
  FanSpeedConfig,
  FanSpeedProfile,
  GpuModelId,
  GpuOptionConfig,
  PcRigPresetId,
  RamOptionConfig,
  RamOptionId,
  PcRigProfileConfig,
  PowerDistributionItem,
  SystemVitalsSummary,
  ThermalStressPoint,
  TopFanDirection,
  WorkstationBenchmarkItem,
  WorkstationComponentSpec
} from '@models/workstation.models';
import { getAirflowLayouts, getSpeedProfiles } from '@pages/workstation/data/airflow-layouts.data';
import { getPowerDistribution, getThermalStressPoints, getWorkstationBenchmarks } from '@pages/workstation/data/benchmarks.data';
import { getCoolerOptions, getCpuOptions, getFanModelOptions, getGpuOptions, getRamOptions } from '@pages/workstation/data/hardware-options.data';
import { getRigPresets } from '@pages/workstation/data/rig-presets.data';
import { getSystemVitals, getWorkstationSpecs } from '@pages/workstation/data/workstation-specs.data';
import { getComponentCondition, getConditionReport } from '@pages/workstation/utils/workstation-thermals.util';

/**
 * Service providing workstation hardware specifications and airflow simulation configurations.
 */
@Injectable({ providedIn: 'root' })
export class WorkstationService {
  /** Currently active PC rig preset profile. */
  public readonly activeRigId = signal<PcRigPresetId>('darkflash-leo');

  /** Currently applied airflow layout ID in the live simulation. */
  public readonly appliedLayoutId = signal<AirflowLayoutId>('standard-mesh');

  /** Staged/pending airflow layout ID selection. */
  public readonly stagedLayoutId = signal<AirflowLayoutId>('standard-mesh');

  /** Currently applied fan speed profile in the live simulation. */
  public readonly appliedSpeedProfile = signal<FanSpeedProfile>('balanced');

  /** Staged/pending fan speed profile selection. */
  public readonly stagedSpeedProfile = signal<FanSpeedProfile>('balanced');

  /** Currently applied direction for darkFlash Leo Top-Rear fan (Slot #1, above CPU & GPU wake). */
  public readonly appliedTopRearFan = signal<TopFanDirection>('off');

  /** Staged/pending direction for darkFlash Leo Top-Rear fan. */
  public readonly stagedTopRearFan = signal<TopFanDirection>('off');

  /** Currently applied direction for darkFlash Leo Top-Front fan (Slot #2, above RAM & AG400 intake). */
  public readonly appliedTopFrontFan = signal<TopFanDirection>('off');

  /** Staged/pending direction for darkFlash Leo Top-Front fan. */
  public readonly stagedTopFrontFan = signal<TopFanDirection>('off');

  /** Currently active fan node being inspected, or null if none. */
  public readonly selectedFan = signal<CaseFanNode | null>(null);

  /** Currently selected component ID for deep live condition inspection. */
  public readonly selectedComponentId = signal<string>('cpu');

  /** Currently selected CPU model. */
  public readonly selectedCpuId = signal<CpuModelId>('i5-10400f');

  /** Currently selected CPU Cooler model. */
  public readonly selectedCoolerId = signal<CpuCoolerId>('ag400');

  /** Currently selected GPU model (RTX 3060 vs GTX 1650). */
  public readonly selectedGpuId = signal<GpuModelId>('rtx-3060');

  /** Currently selected Case Fan model. */
  public readonly selectedFanModelId = signal<FanModelId>('cl6-argb');

  /** Currently selected RAM module option. */
  public readonly selectedRamId = signal<RamOptionId>('corsair-16gb-3200');

  /** Active PC Rig Preset configuration details. */
  public readonly currentRigProfile = computed<PcRigProfileConfig>(() => {
    const found = this.getRigPresets().find((r) => r.id === this.activeRigId());
    return found ?? this.getRigPresets()[0];
  });

  /** Currently selected CPU configuration details. */
  public readonly currentCpuConfig = computed<CpuOptionConfig>(() => {
    const found = this.getCpuOptions().find((c) => c.id === this.selectedCpuId());
    return found ?? this.getCpuOptions()[0];
  });

  /** Currently selected CPU Cooler configuration details. */
  public readonly currentCoolerConfig = computed<CpuCoolerOptionConfig>(() => {
    const found = this.getCoolerOptions().find((c) => c.id === this.selectedCoolerId());
    return found ?? this.getCoolerOptions()[0];
  });

  /** Currently selected GPU configuration details. */
  public readonly currentGpuConfig = computed<GpuOptionConfig>(() => {
    const found = this.getGpuOptions().find((g) => g.id === this.selectedGpuId());
    return found ?? this.getGpuOptions()[0];
  });

  /** Currently selected Case Fan model configuration. */
  public readonly currentFanModelConfig = computed<FanModelConfig>(() => {
    const found = this.getFanModelOptions().find((f) => f.id === this.selectedFanModelId());
    return found ?? this.getFanModelOptions()[0];
  });

  /** Currently selected RAM module configuration. */
  public readonly currentRamConfig = computed<RamOptionConfig>(() => {
    const found = this.getRamOptions().find((r) => r.id === this.selectedRamId());
    return found ?? this.getRamOptions()[0];
  });

  /** Dynamic CPU fan RPM determined by the active cooler model and active speed profile. */
  public readonly dynamicCpuFanRpm = computed<number>(() => {
    const cooler = this.currentCoolerConfig();
    const profile = this.appliedSpeedProfile();
    switch (profile) {
      case 'silent':
        return cooler.silentRpm;
      case 'turbo':
        return cooler.turboRpm;
      case 'balanced':
      default:
        return cooler.balancedRpm;
    }
  });

  /** Dynamic Case fan RPM determined by the active fan model and active speed profile. */
  /**
   * Real-time dynamic aerodynamic, thermal, and electrical analysis of the customized hardware.
   * Synthesizes advantages, disadvantages, pressure delta, temperature estimates, and acoustic levels.
   */
  public readonly activeCustomizationAnalysis = computed<CustomizationTradeoffAnalysis>(() => {
    const cpu = this.currentCpuConfig();
    const cooler = this.currentCoolerConfig();
    const gpu = this.currentGpuConfig();
    const fan = this.currentFanModelConfig();
    const ram = this.currentRamConfig();
    const rig = this.currentRigProfile();
    const speedProfile = this.appliedSpeedProfile();
    const rearTop = this.appliedTopRearFan();
    const frontTop = this.appliedTopFrontFan();

    const intakeCfm = this.dynamicIntakeCfm();
    const exhaustCfm = this.dynamicExhaustCfm();
    const netPressure = intakeCfm - exhaustCfm;

    let pressureState = 'Neutral Air Pressure';
    let pressureVerdict: 'optimal' | 'acceptable' | 'warning' = 'acceptable';
    if (netPressure >= 30) {
      pressureState = `Strong Positive (+${netPressure} CFM)`;
      pressureVerdict = 'optimal';
    } else if (netPressure > 0) {
      pressureState = `Balanced Positive (+${netPressure} CFM)`;
      pressureVerdict = 'optimal';
    } else if (netPressure < 0) {
      pressureState = `Negative Pressure (${netPressure} CFM)`;
      pressureVerdict = 'warning';
    }

    const psuCapacityWatts = rig.id === 'deepcool-matrexx40' ? 650 : 750;
    const totalTdp = cpu.maxLoadWatts + gpu.loadWatts + (ram.capacityGb >= 32 ? 25 : 15) + 35;
    const psuMargin = Math.max(0, psuCapacityWatts - totalTdp);
    const psuUtilization = Math.round((totalTdp / psuCapacityWatts) * 100);
    const psuStatus: 'safe' | 'optimal' | 'warning' = psuUtilization > 85 ? 'warning' : psuUtilization > 65 ? 'optimal' : 'safe';

    const cpuRatio = cpu.maxLoadWatts / Math.max(50, cooler.coolingCapacityTdp);
    let cpuTemp = 48 + (cpuRatio * 30);
    if (cooler.id === 'intel-stock' && cpu.maxLoadWatts > 70) cpuTemp += 11;
    if (gpu.tdpWatts >= 170) cpuTemp += 3.5;
    if (frontTop === 'intake') cpuTemp -= 3.0;
    if (frontTop === 'exhaust') cpuTemp += 3.5;
    if (fan.staticPressureMmH2o >= 2.0) cpuTemp -= 2.0;
    if (speedProfile === 'silent') cpuTemp += 4.5;
    if (speedProfile === 'turbo') cpuTemp -= 4.0;
    const cpuTempFormatted = `${Math.round(cpuTemp)}°C`;

    let gpuTemp = 42 + (gpu.tdpWatts * 0.16);
    if (gpu.fanCount >= 3) gpuTemp -= 4.5;
    if (gpu.fanCount === 1) gpuTemp += 5.0;
    if (intakeCfm > 120) gpuTemp -= 3.0;
    if (speedProfile === 'silent') gpuTemp += 5.0;
    if (speedProfile === 'turbo') gpuTemp -= 4.0;
    const gpuTempFormatted = `${Math.round(gpuTemp)}°C`;

    let dba = 21.0 + (cooler.maxNoiseDba * 0.25) + (fan.maxNoiseDba * 0.35);
    if (speedProfile === 'silent') dba = Math.max(18.5, dba - 7.5);
    if (speedProfile === 'turbo') dba = dba + 8.5;
    const acousticRating = Math.round(dba * 10) / 10;
    let acousticCategory = 'Studio Quiet';
    if (acousticRating <= 22) acousticCategory = 'Whisper Silent';
    else if (acousticRating <= 30) acousticCategory = 'Studio Quiet';
    else if (acousticRating <= 37) acousticCategory = 'Moderate Flow';
    else acousticCategory = 'Audible High Flow';

    const keyAdvantages: string[] = [];
    const keyDisadvantages: string[] = [];

    if (cpu.advantages?.length) keyAdvantages.push(cpu.advantages[0]);
    if (cooler.advantages?.length) keyAdvantages.push(cooler.advantages[0]);
    if (gpu.advantages?.length) keyAdvantages.push(gpu.advantages[0]);
    if (fan.advantages?.length) keyAdvantages.push(fan.advantages[0]);
    if (ram.advantages?.length) keyAdvantages.push(ram.advantages[0]);

    if (netPressure > 0) {
      keyAdvantages.push(`Positive Pressure (+${netPressure} CFM net) repels dust ingress through chassis joints`);
    }
    if (frontTop === 'intake') {
      keyAdvantages.push(`Top-Front intake directs fresh ambient airflow straight to the ${cooler.shortName}`);
    }
    if (rearTop === 'exhaust') {
      keyAdvantages.push(`Top-Rear exhaust actively evacuates GPU thermal wake and CPU heatsink dissipation`);
    }

    if (cpu.disadvantages?.length) keyDisadvantages.push(cpu.disadvantages[0]);
    if (cooler.disadvantages?.length) keyDisadvantages.push(cooler.disadvantages[0]);
    if (gpu.disadvantages?.length) keyDisadvantages.push(gpu.disadvantages[0]);
    if (fan.disadvantages?.length) keyDisadvantages.push(fan.disadvantages[0]);
    if (ram.disadvantages?.length) keyDisadvantages.push(ram.disadvantages[0]);

    if (netPressure < 0) {
      keyDisadvantages.push(`Negative pressure (${netPressure} CFM) ingresses fine dust particles via rear PCIe brackets`);
    }
    if (frontTop === 'exhaust') {
      keyDisadvantages.push(`Top-Front fan set to Exhaust short-circuits front intake air before reaching CPU cooler`);
    }
    if (rearTop === 'intake') {
      keyDisadvantages.push(`Top-Rear intake injects downward air into rear exhaust stream, creating localized shear turbulence`);
    }
    if (cooler.id === 'intel-stock' && cpu.tdpWatts > 65) {
      keyDisadvantages.push(`Stock cooler is under-dimensioned for ${cpu.shortName} (${cpu.maxLoadWatts}W Turbo), thermal throttling risk under load`);
    }

    let tip = `Configuration offers balanced thermal headroom and low acoustic resonance for development workflows.`;
    if (frontTop === 'exhaust') {
      tip = `Recommended: Set Top-Front fan to Intake or Off so it does not exhaust cool air meant for the CPU heatsink.`;
    } else if (netPressure < 0) {
      tip = `Increase front intake fan curve or decrease top exhaust speeds to maintain positive chassis static pressure.`;
    } else if (gpu.tdpWatts >= 170 && cooler.id === 'ag400') {
      tip = `High upward GPU heat plume detected. Setting Top-Rear fan to Exhaust will evacuate thermal wake efficiently.`;
    }

    return {
      netPressureCfm: netPressure,
      pressureState,
      pressureVerdict,
      estimatedCpuLoadTemp: cpuTempFormatted,
      estimatedGpuLoadTemp: gpuTempFormatted,
      totalSystemTdpWatts: totalTdp,
      psuSafetyMarginWatts: psuMargin,
      psuUtilizationPercent: psuUtilization,
      psuSafetyStatus: psuStatus,
      acousticRatingDba: acousticRating,
      acousticCategory,
      keyAdvantages,
      keyDisadvantages,
      thermalTip: tip
    };
  });

  public readonly dynamicCaseFanRpm = computed<number>(() => {
    const fan = this.currentFanModelConfig();
    const profile = this.appliedSpeedProfile();
    switch (profile) {
      case 'silent':
        return fan.silentRpm;
      case 'turbo':
        return fan.turboRpm;
      case 'balanced':
      default:
        return fan.balancedRpm;
    }
  });

  /** Whether the thermal heatmap overlay is visible on the chassis schematic. */
  public readonly showThermalZones = signal<boolean>(true);

  /** Whether dynamic airflow streamline animations are running. */
  public readonly showAirflowStreams = signal<boolean>(true);

  /** Confirmation toast message when a configuration is applied. */
  public readonly recentlyAppliedMessage = signal<string | null>(null);

  /** Timer handle for dismissible notification. */
  private messageTimeoutId: ReturnType<typeof setTimeout> | null = null;

  /** Computed total count of applied top fans (0, 1, or 2). */
  public readonly appliedTopFansCount = computed<number>(() => {
    let count = 0;
    if (this.appliedTopRearFan() !== 'off') {
      count += 1;
    }
    if (this.appliedTopFrontFan() !== 'off') {
      count += 1;
    }
    return count;
  });

  /** Computed total count of staged top fans. */
  public readonly stagedTopFansCount = computed<number>(() => {
    let count = 0;
    if (this.stagedTopRearFan() !== 'off') {
      count += 1;
    }
    if (this.stagedTopFrontFan() !== 'off') {
      count += 1;
    }
    return count;
  });

  /** Whether there is a pending top fan direction modification. */
  public readonly hasPendingTopFansChange = computed<boolean>(
    () => this.stagedTopRearFan() !== this.appliedTopRearFan() || this.stagedTopFrontFan() !== this.appliedTopFrontFan()
  );

  /** Whether there is a pending fan speed profile modification. */
  public readonly hasPendingSpeedChange = computed<boolean>(
    () => this.stagedSpeedProfile() !== this.appliedSpeedProfile()
  );

  /** Whether there is a pending layout modification. */
  public readonly hasPendingLayoutChange = computed<boolean>(
    () => this.stagedLayoutId() !== this.appliedLayoutId()
  );

  /** Whether any unapplied configuration changes exist. */
  public readonly hasAnyPendingChange = computed<boolean>(
    () => this.hasPendingTopFansChange() || this.hasPendingSpeedChange() || this.hasPendingLayoutChange()
  );

  /** Detailed thermal, pressure, and acoustic condition report for the currently applied setup. */
  public readonly currentConditionReport = computed<AirflowConditionReport>(() =>
    this.getConditionReport(
      this.appliedTopRearFan(),
      this.appliedTopFrontFan(),
      this.appliedSpeedProfile(),
      this.appliedLayoutId(),
      this.selectedCpuId(),
      this.selectedCoolerId(),
      this.selectedGpuId(),
      this.selectedFanModelId()
    )
  );

  /** Real-time, configuration-aware condition report for the currently selected component. */
  public readonly selectedComponentCondition = computed<ComponentConditionDetail>(() =>
    this.getComponentCondition(
      this.selectedComponentId(),
      this.appliedTopRearFan(),
      this.appliedTopFrontFan(),
      this.appliedSpeedProfile(),
      this.appliedLayoutId()
    )
  );

  /** Computes the scaled intake CFM based on current speed multiplier and active intake top fans. */
  public readonly dynamicIntakeCfm = computed<number>(() => {
    const layout = this.getAirflowLayouts().find((l) => l.id === this.appliedLayoutId());
    const profile = this.getSpeedProfiles().find((p) => p.profile === this.appliedSpeedProfile());
    const fan = this.currentFanModelConfig();
    if (!layout || !profile) {
      return 145;
    }
    // Scale intake flow proportionally with the selected fan model's max CFM (baseline 55 CFM)
    const fanMultiplier = fan ? (fan.maxCfm / 55.0) : 1.0;
    const isMatrexx = this.appliedLayoutId() === 'matrexx-40';
    const isMaxcool = this.appliedLayoutId() === 'maxcool-mc5';
    const baseCfm = isMatrexx || isMaxcool ? 104 : 145;
    const topSlotCfm = isMatrexx ? 52 : 40;

    const rearTopIntake: number = this.appliedTopRearFan() === 'intake' ? Math.round(topSlotCfm * fanMultiplier) : 0;
    const frontTopIntake: number = this.appliedTopFrontFan() === 'intake' ? Math.round(topSlotCfm * fanMultiplier) : 0;
    const baseIntake: number = Math.round(baseCfm * fanMultiplier) + rearTopIntake + frontTopIntake;
    return Math.round(baseIntake * profile.multiplier);
  });

  /** Computes the scaled exhaust CFM based on current speed multiplier and active exhaust top fans. */
  public readonly dynamicExhaustCfm = computed<number>(() => {
    const layout = this.getAirflowLayouts().find((l) => l.id === this.appliedLayoutId());
    const profile = this.getSpeedProfiles().find((p) => p.profile === this.appliedSpeedProfile());
    const fan = this.currentFanModelConfig();
    if (!layout || !profile) {
      return 55;
    }
    // Scale exhaust flow proportionally with the selected fan model's max CFM (baseline 55 CFM)
    const fanMultiplier = fan ? (fan.maxCfm / 55.0) : 1.0;
    const isMatrexx = this.appliedLayoutId() === 'matrexx-40';
    const isMaxcool = this.appliedLayoutId() === 'maxcool-mc5';
    const baseCfm = isMatrexx || isMaxcool ? 52 : 55;
    const topSlotCfm = isMatrexx ? 52 : 40;

    const rearTopExhaust: number = this.appliedTopRearFan() === 'exhaust' ? Math.round(topSlotCfm * fanMultiplier) : 0;
    const frontTopExhaust: number = this.appliedTopFrontFan() === 'exhaust' ? Math.round(topSlotCfm * fanMultiplier) : 0;
    const baseExhaust: number = Math.round(baseCfm * fanMultiplier) + rearTopExhaust + frontTopExhaust;
    return Math.round(baseExhaust * profile.multiplier);
  });

  /** Computes net pressure differential (Intake - Exhaust). */
  public readonly netPressureCfm = computed<number>(() => this.dynamicIntakeCfm() - this.dynamicExhaustCfm());

  /** Descriptive badge label for the current pressure state. */
  public readonly pressureStatusText = computed<string>(() => {
    const net: number = this.netPressureCfm();
    if (net >= 40) {
      return 'Strong Positive (Dust-Repelling)';
    }
    if (net > 0) {
      return 'Balanced Positive Flow';
    }
    if (net === 0) {
      return 'Neutral Air Pressure';
    }
    return 'Negative Airflow Pressure';
  });

  /** Computes fan speed animation duration in seconds for CSS spin animation based on actual RPM. */
  public readonly fanAnimationDuration = computed<string>(() => {
    const rpm = this.dynamicCaseFanRpm();
    const dur = Math.max(0.25, Math.min(1.8, 850 / rpm));
    return `${dur.toFixed(2)}s`;
  });

  /** Computes airflow particle streamline animation duration in seconds based on actual RPM & airflow velocity. */
  public readonly streamlineAnimationDuration = computed<string>(() => {
    const rpm = this.dynamicCaseFanRpm();
    const dur = Math.max(0.8, Math.min(3.5, 2400 / rpm));
    return `${dur.toFixed(2)}s`;
  });

  /**
   * Stages a target airflow layout style.
   *
   * @param layoutId - The target layout ID ('standard-mesh' or 'dual-chamber')
   */
  public stageLayout(layoutId: AirflowLayoutId): void {
    this.stagedLayoutId.set(layoutId);
  }

  /**
   * Applies the staged layout to the live simulation.
   */
  public applyLayoutChange(): void {
    const targetLayout: AirflowLayoutId = this.stagedLayoutId();
    this.appliedLayoutId.set(targetLayout);

    const layout = this.getAirflowLayouts().find((l) => l.id === targetLayout);
    if (layout && layout.fans.length > 0) {
      this.selectedFan.set(layout.fans[0]);
    }

    const name: string =
      targetLayout === 'standard-mesh'
        ? 'darkFlash Leo ATX'
        : targetLayout === 'matrexx-40'
          ? 'DeepCool MATREXX 40 3FS'
          : targetLayout === 'maxcool-mc5'
            ? 'Maxcool Inferno MC5 (5-Fan)'
            : 'Dual-Chamber Panoramic';
    this.flashNotification(`Chassis Layout Applied: ${name}`);
  }

  /**
   * Activates a specific PC Rig Preset and applies all associated component configs.
   */
  public selectRigPreset(rigId: PcRigPresetId): void {
    this.activeRigId.set(rigId);
    if (rigId === 'maxcool-mc5') {
      this.appliedLayoutId.set('maxcool-mc5');
      this.stagedLayoutId.set('maxcool-mc5');
      this.selectedCpuId.set('r5-5600');
      this.selectedGpuId.set('gtx-1650s');
      this.selectedCoolerId.set('ak400');
      this.selectedFanModelId.set('maxcool-mc5-fan');
      this.selectedRamId.set('corsair-16gb-3200');
      this.appliedTopRearFan.set('exhaust');
      this.appliedTopFrontFan.set('exhaust');
      this.stagedTopRearFan.set('exhaust');
      this.stagedTopFrontFan.set('exhaust');
      this.flashNotification('Active Rig: Maxcool Inferno MC5 (Ryzen 5 5600 • GTX 1650 Super • B550M WiFi • AK400 • 5 Fans)');
    } else if (rigId === 'deepcool-matrexx40') {
      this.appliedLayoutId.set('matrexx-40');
      this.stagedLayoutId.set('matrexx-40');
      this.selectedCpuId.set('i5-12400');
      this.selectedGpuId.set('r7-360');
      this.selectedCoolerId.set('ag400');
      this.selectedFanModelId.set('deepcool-3fs');
      this.selectedRamId.set('corsair-16gb-3200');
      this.flashNotification('Active Rig: DeepCool MATREXX 40 3FS (i5-12400 • R7 360 • B660M • Samsung 980 PRO)');
    } else {
      this.appliedLayoutId.set('standard-mesh');
      this.stagedLayoutId.set('standard-mesh');
      this.selectedCpuId.set('i5-10400f');
      this.selectedGpuId.set('rtx-3060');
      this.selectedCoolerId.set('ag400');
      this.selectedFanModelId.set('cl6-argb');
      this.selectedRamId.set('corsair-32gb-3200');
      this.flashNotification('Active Rig: darkFlash Leo Studio (i5-10400F • RTX 3060 12GB • 750W Gold)');
    }
  }

  /**
   * Stages a target fan speed profile.
   *
   * @param profile - The target speed profile ('silent', 'balanced', 'turbo')
   */
  public stageSpeedProfile(profile: FanSpeedProfile): void {
    this.stagedSpeedProfile.set(profile);
  }

  /**
   * Applies the staged fan speed profile to the live simulation.
   */
  public applySpeedProfileChange(): void {
    const targetProfile: FanSpeedProfile = this.stagedSpeedProfile();
    this.appliedSpeedProfile.set(targetProfile);

    const label: string =
      targetProfile === 'silent' ? 'Silent Mode (800 RPM)' : targetProfile === 'turbo' ? 'Turbo Cooling (1800 RPM)' : 'Balanced Mode (1250 RPM)';
    this.flashNotification(`Fan Speed Profile Applied: ${label}`);
  }

  /**
   * Stages the direction for a specific top fan mount ('rearTop' or 'frontTop').
   *
   * @param slot - Which top slot to configure.
   * @param direction - Direction mode.
   */
  public stageTopFan(slot: 'rearTop' | 'frontTop', direction: TopFanDirection): void {
    if (slot === 'rearTop') {
      this.stagedTopRearFan.set(direction);
    } else {
      this.stagedTopFrontFan.set(direction);
    }
  }

  /**
   * Stages a preconfigured aerodynamic top fan setup preset.
   *
   * @param preset - Preset key identifier.
   */
  public stageTopPreset(preset: 'stock' | 'rear-exhaust' | 'hybrid' | 'dual-exhaust' | 'dual-intake'): void {
    switch (preset) {
      case 'stock':
        this.stagedTopRearFan.set('off');
        this.stagedTopFrontFan.set('off');
        break;
      case 'rear-exhaust':
        this.stagedTopRearFan.set('exhaust');
        this.stagedTopFrontFan.set('off');
        break;
      case 'hybrid':
        this.stagedTopRearFan.set('exhaust');
        this.stagedTopFrontFan.set('intake');
        break;
      case 'dual-exhaust':
        this.stagedTopRearFan.set('exhaust');
        this.stagedTopFrontFan.set('exhaust');
        break;
      case 'dual-intake':
        this.stagedTopRearFan.set('intake');
        this.stagedTopFrontFan.set('intake');
        break;
    }
  }

  /**
   * Applies the staged top fans intake/exhaust configuration to the live simulation.
   */
  public applyTopFansChange(): void {
    const rear: TopFanDirection = this.stagedTopRearFan();
    const front: TopFanDirection = this.stagedTopFrontFan();

    this.appliedTopRearFan.set(rear);
    this.appliedTopFrontFan.set(front);

    let label: string = 'Stock (0 Top Fans • Passive Mesh)';
    if (rear === 'exhaust' && front === 'intake') {
      label = 'Hybrid Push-Pull (Front Intake ↓ / Rear Exhaust ↑)';
    } else if (rear === 'exhaust' && front === 'exhaust') {
      label = 'Dual Top Exhaust ↑↑ (Full 6-Fan Chimney Flow)';
    } else if (rear === 'exhaust' && front === 'off') {
      label = 'Rear-Top Exhaust Only ↑ (Direct Plume Evacuation)';
    } else if (rear === 'intake' && front === 'intake') {
      label = 'Dual Top Intake ↓↓ (Ultra Positive Pressure Downdraft)';
    } else if (rear === 'off' && front === 'intake') {
      label = 'Front-Top Intake Only ↓ (Direct CPU Cooler Feed)';
    } else if (rear !== 'off' || front !== 'off') {
      label = `Custom Top Array (Rear: ${rear.toUpperCase()}, Front: ${front.toUpperCase()})`;
    }

    this.flashNotification(`Top Fan Setup Applied: ${label}`);
  }

  /**
   * Applies all currently pending configuration modifications simultaneously.
   */
  public applyAllPendingChanges(): void {
    const layoutChanged: boolean = this.stagedLayoutId() !== this.appliedLayoutId();
    this.appliedTopRearFan.set(this.stagedTopRearFan());
    this.appliedTopFrontFan.set(this.stagedTopFrontFan());
    this.appliedSpeedProfile.set(this.stagedSpeedProfile());
    this.appliedLayoutId.set(this.stagedLayoutId());

    // Same as applyLayoutChange(): inspect a fan that exists in the new chassis.
    if (layoutChanged) {
      const layout = this.getAirflowLayouts().find((l) => l.id === this.stagedLayoutId());
      if (layout && layout.fans.length > 0) {
        this.selectedFan.set(layout.fans[0]);
      }
    }
    this.flashNotification('All Staged Configuration Changes Applied Successfully!');
  }

  /**
   * Discards all pending staged changes, resetting controls to the currently active simulation state.
   */
  public discardPendingChanges(): void {
    this.stagedTopRearFan.set(this.appliedTopRearFan());
    this.stagedTopFrontFan.set(this.appliedTopFrontFan());
    this.stagedSpeedProfile.set(this.appliedSpeedProfile());
    this.stagedLayoutId.set(this.appliedLayoutId());
    this.flashNotification('Pending configuration changes discarded.');
  }

  /**
   * Sets the currently inspected fan node and updates the active component condition inspection.
   *
   * @param fan - CaseFanNode to inspect or null to deselect.
   */
  public inspectFan(fan: CaseFanNode | null): void {
    this.selectedFan.set(fan);
    if (fan) {
      this.selectedComponentId.set(fan.id);
    }
  }

  /**
   * Selects a specific workstation hardware component.
   *
   * @param componentId - The target component identifier.
   */
  /**
   * Sets the active CPU model and flashes notification.
   *
   * @param id - Target CpuModelId.
   */
  public selectCpu(id: CpuModelId): void {
    this.selectedCpuId.set(id);
    const cpu = this.getCpuOptions().find((c) => c.id === id);
    if (cpu) {
      this.flashNotification(`CPU Selected: ${cpu.name} (${cpu.cores} • ${cpu.tdpWatts}W TDP)`);
    }
  }

  /**
   * Sets the active CPU cooler model and flashes notification.
   *
   * @param id - Target CpuCoolerId.
   */
  public selectCooler(id: CpuCoolerId): void {
    this.selectedCoolerId.set(id);
    const cooler = this.getCoolerOptions().find((c) => c.id === id);
    if (cooler) {
      this.flashNotification(`CPU Cooler Selected: ${cooler.name} (${cooler.coolingCapacityTdp}W Cap)`);
    }
  }

  /**
   * Sets the active GPU model (RTX 3060 vs GTX 1650) and flashes notification.
   *
   * @param id - Target GpuModelId.
   */
  public selectGpu(id: GpuModelId): void {
    this.selectedGpuId.set(id);
    const gpu = this.getGpuOptions().find((g) => g.id === id);
    if (gpu) {
      this.flashNotification(`GPU Selected: ${gpu.name} (${gpu.vram} • ${gpu.tdpWatts}W TDP)`);
    }
  }

  /**
   * Sets the active chassis fan model and flashes notification.
   *
   * @param id - Target FanModelId.
   */
  public selectFanModel(id: FanModelId): void {
    this.selectedFanModelId.set(id);
    const fan = this.getFanModelOptions().find((f) => f.id === id);
    if (fan) {
      this.flashNotification(`Chassis Fans Selected: ${fan.name}`);
    }
  }

  /**
   * Selects active RAM module configuration.
   *
   * @param id - RamOptionId identifier.
   */
  public selectRam(id: RamOptionId): void {
    this.selectedRamId.set(id);
    const ram = this.getRamOptions().find((r) => r.id === id);
    if (ram) {
      this.flashNotification(`System Memory Configured: ${ram.name}`);
    }
  }

  public selectComponent(componentId: string): void {
    this.selectedComponentId.set(componentId);
    const layout = this.getAirflowLayouts().find((l) => l.id === this.appliedLayoutId());
    if (layout) {
      const matchedFan = layout.fans.find((f: CaseFanNode) => f.id === componentId);
      this.selectedFan.set(matchedFan ?? null);
    }
  }

  /**
   * Toggles the visibility of thermal zones on the chassis diagram.
   */
  public toggleThermalZones(): void {
    this.showThermalZones.update((current: boolean) => !current);
  }

  /**
   * Toggles the visibility of animated airflow streamlines.
   */
  public toggleAirflowStreams(): void {
    this.showAirflowStreams.update((current: boolean) => !current);
  }

  /**
   * Displays a flash confirmation notification for 4.5 seconds.
   *
   * @param message - Notification text to show.
   */
  public flashNotification(message: string): void {
    if (this.messageTimeoutId !== null) {
      clearTimeout(this.messageTimeoutId);
    }
    this.recentlyAppliedMessage.set(message);
    this.messageTimeoutId = setTimeout(() => {
      this.recentlyAppliedMessage.set(null);
      this.messageTimeoutId = null;
    }, 4500);
  }

  // ── Static data and calculations (implemented in pages/workstation/data and utils) ──

  /**
   * Retrieves all available PC rig preset profiles.
   */
  public getRigPresets(): Array<PcRigProfileConfig> {
    return getRigPresets();
  }

  /**
   * Retrieves the detailed hardware specifications for the user's build.
   *
   * @returns Array of WorkstationComponentSpec representing all build components.
   */
  public getWorkstationSpecs(): Array<WorkstationComponentSpec> {
    return getWorkstationSpecs(this.activeRigId());
  }

  /**
   * Retrieves high-level hardware summary vitals for the workstation.
   *
   * @returns SystemVitalsSummary containing core specs.
   */
  public getSystemVitals(): SystemVitalsSummary {
    return getSystemVitals(this.activeRigId());
  }

  /**
   * Retrieves the available airflow layout models for interactive comparison.
   *
   * @returns Array of AirflowLayout objects.
   */
  public getAirflowLayouts(): Array<AirflowLayout> {
    return getAirflowLayouts();
  }

  /**
   * Retrieves fan speed presets (silent, balanced, turbo) with simulated acoustic and thermal stats.
   *
   * @returns Array of FanSpeedConfig objects.
   */
  public getSpeedProfiles(): Array<FanSpeedConfig> {
    return getSpeedProfiles();
  }

  /**
   * Retrieves available CPU processor models for the workstation architecture.
   *
   * @returns Array of CpuOptionConfig.
   */
  public getCpuOptions(): Array<CpuOptionConfig> {
    return getCpuOptions();
  }

  /**
   * Retrieves available CPU Cooler options and their RPM acoustic profiles.
   *
   * @returns Array of CpuCoolerOptionConfig.
   */
  public getCoolerOptions(): Array<CpuCoolerOptionConfig> {
    return getCoolerOptions();
  }

  /**
   * Retrieves available GPU options comparing RTX 3060 vs GTX 1650.
   *
   * @returns Array of GpuOptionConfig.
   */
  public getGpuOptions(): Array<GpuOptionConfig> {
    return getGpuOptions();
  }

  /**
   * Retrieves case fan models with acoustic and CFM ratings.
   *
   * @returns Array of FanModelConfig.
   */
  public getFanModelOptions(): Array<FanModelConfig> {
    return getFanModelOptions();
  }

  /**
   * Retrieves RAM memory upgrade options for the workstation builds.
   *
   * @returns Array of RamOptionConfig.
   */
  public getRamOptions(): Array<RamOptionConfig> {
    return getRamOptions();
  }

  /**
   * Retrieves verified developer, AI inference, and synthetic benchmarks for the workstation.
   *
   * @returns Array of WorkstationBenchmarkItem.
   */
  public getWorkstationBenchmarks(): Array<WorkstationBenchmarkItem> {
    return getWorkstationBenchmarks();
  }

  /**
   * Retrieves thermal stress testing points across operating workloads.
   *
   * @returns Array of ThermalStressPoint.
   */
  public getThermalStressPoints(): Array<ThermalStressPoint> {
    return getThermalStressPoints();
  }

  /**
   * Retrieves power supply load distribution breakdown across hardware rails.
   *
   * @returns Array of PowerDistributionItem.
   */
  public getPowerDistribution(): Array<PowerDistributionItem> {
    return getPowerDistribution();
  }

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
  public getConditionReport(
    rearTop: TopFanDirection = 'off',
    frontTop: TopFanDirection = 'off',
    speedProfile: FanSpeedProfile = 'balanced',
    layoutId: AirflowLayoutId = 'standard-mesh',
    cpuId: CpuModelId = 'i5-10400f',
    coolerId: CpuCoolerId = 'ag400',
    gpuId: GpuModelId = 'rtx-3060',
    fanModelId: FanModelId = 'cl6-argb'
  ): AirflowConditionReport {
    return getConditionReport(rearTop, frontTop, speedProfile, layoutId, cpuId, coolerId, gpuId, fanModelId);
  }

  public getComponentCondition(
    componentId: string,
    rearTop: TopFanDirection = 'off',
    frontTop: TopFanDirection = 'off',
    speedProfile: FanSpeedProfile = 'balanced',
    layoutId: AirflowLayoutId = 'standard-mesh'
  ): ComponentConditionDetail {
    return getComponentCondition(componentId, rearTop, frontTop, speedProfile, layoutId);
  }
}
