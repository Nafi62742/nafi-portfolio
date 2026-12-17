import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

import { WORKSTATION_I18N, WorkstationI18n } from '../i18n/workstation.i18n';
import {
  CpuCoolerOptionConfig,
  CpuOptionConfig,
  FanModelConfig,
  GpuOptionConfig,
  RamOptionConfig,
  SystemVitalsSummary,
  WorkstationComponentSpec
} from '@models/workstation.models';
import { WorkstationService } from '@services/workstation.service';

type SpecFilterId = 'all' | 'compute' | 'gpu' | 'cooling' | 'storage' | 'power';
type SpecCategory = WorkstationComponentSpec['category'];
type TradeoffCategory = 'all' | 'cpu' | 'gpu' | 'cooler' | 'chassis' | 'psu';

/** One component filter chip. */
interface SpecFilter {
  id:         SpecFilterId;
  labelKey:   keyof WorkstationI18n;
  icon:       string;
  color:      string;
  categories: ReadonlyArray<SpecCategory>;
}

/** Component filter chips, in display order ('all' has no category list). */
const SPEC_FILTERS: ReadonlyArray<SpecFilter> = [
  { id: 'all',     labelKey: 'specs_filter_all',     icon: 'fa-layer-group', color: 'text-cyan-400',    categories: [] },
  { id: 'compute', labelKey: 'specs_filter_compute', icon: 'fa-microchip',   color: 'text-cyan-400',    categories: ['cpu', 'motherboard'] },
  { id: 'gpu',     labelKey: 'specs_filter_gpu',     icon: 'fa-gamepad',     color: 'text-emerald-400', categories: ['gpu'] },
  { id: 'cooling', labelKey: 'specs_filter_cooling', icon: 'fa-fan',         color: 'text-rose-400',    categories: ['cooler', 'fans'] },
  { id: 'storage', labelKey: 'specs_filter_storage', icon: 'fa-hard-drive',  color: 'text-indigo-400',  categories: ['storage', 'ram'] },
  { id: 'power',   labelKey: 'specs_filter_power',   icon: 'fa-bolt',        color: 'text-amber-400',   categories: ['psu', 'case'] }
];

/**
 * Simulation inspector target for each spec category. The inspector only knows
 * cpu/gpu/ram/vrm/psu/nvme/hdd-bay/case (+ individual fans); anything else used to
 * fall through to the CPU report.
 */
const SIM_TARGET: Record<SpecCategory, string> = {
  cpu:         'cpu',
  cooler:      'cpu',
  motherboard: 'vrm',
  gpu:         'gpu',
  ram:         'ram',
  storage:     'nvme',
  psu:         'psu',
  case:        'case',
  fans:        'case'
};

/** Trade-off studio tabs, in display order. */
const TRADEOFF_TABS: ReadonlyArray<{ id: TradeoffCategory; icon: string; labelKey: keyof WorkstationI18n }> = [
  { id: 'chassis', icon: 'fa-server',      labelKey: 'tradeoff_tab_chassis' },
  { id: 'cpu',     icon: 'fa-microchip',   labelKey: 'tradeoff_tab_cpu' },
  { id: 'gpu',     icon: 'fa-gamepad',     labelKey: 'tradeoff_tab_gpu' },
  { id: 'cooler',  icon: 'fa-fan',         labelKey: 'tradeoff_tab_cooler' },
  { id: 'psu',     icon: 'fa-bolt',        labelKey: 'tradeoff_tab_psu' },
  { id: 'all',     icon: 'fa-layer-group', labelKey: 'tradeoff_tab_all' }
];

/** Spec rows shown on a collapsed card. */
const KEY_SPEC_COUNT: number = 4;

/**
 * Hardware specifications page: rig vitals, filterable component cards
 * (compact, expandable in place) and the trade-off comparison matrices.
 */
@Component({
    selector: 'app-workstation-specs',
    imports: [CommonModule, RouterModule],
    templateUrl: './workstation-specs.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './workstation-specs.scss'
})
export class WorkstationSpecsComponent {
  /** Translation labels. */
  public readonly labels: WorkstationI18n = WORKSTATION_I18N;

  /** Workstation service. */
  public readonly ws: WorkstationService = inject(WorkstationService);

  /** Router instance. */
  private readonly router: Router = inject(Router);

  /** Number of spec rows on a collapsed card. */
  public readonly keySpecCount: number = KEY_SPEC_COUNT;

  /** Full array of component specs (reactive to the active rig). */
  public readonly allSpecs = computed<Array<WorkstationComponentSpec>>(() => {
    this.ws.activeRigId();
    return this.ws.getWorkstationSpecs();
  });

  /** System vitals summary metrics (reactive to the active rig). */
  public readonly vitals = computed<SystemVitalsSummary | null>(() => {
    this.ws.activeRigId();
    return this.ws.getSystemVitals();
  });

  /** Currently active rig preset ID. */
  public readonly activeRigId = this.ws.activeRigId;

  /** Active rig profile configuration details. */
  public readonly currentRig = this.ws.currentRigProfile;

  /** Currently selected component filter. */
  public readonly activeFilter = signal<SpecFilterId>('all');

  /** Filter chips with live counts; empty categories are hidden. */
  public readonly filters = computed<Array<SpecFilter & { count: number }>>(() => {
    const specs: Array<WorkstationComponentSpec> = this.allSpecs();
    return SPEC_FILTERS
      .map((f: SpecFilter) => ({
        ...f,
        count: f.id === 'all' ? specs.length : specs.filter((s) => f.categories.includes(s.category)).length
      }))
      .filter((f) => f.id === 'all' || f.count > 0);
  });

  /** Component specs matching the active filter. */
  public readonly filteredSpecs = computed<Array<WorkstationComponentSpec>>(() => {
    const filter: SpecFilter | undefined = SPEC_FILTERS.find((f) => f.id === this.activeFilter());
    const specs: Array<WorkstationComponentSpec> = this.allSpecs();
    if (!filter || filter.id === 'all') {
      return specs;
    }
    return specs.filter((s) => filter.categories.includes(s.category));
  });

  /** Names of cards currently expanded to show every spec. */
  public readonly expanded = signal<ReadonlySet<string>>(new Set<string>());

  /** Trade-off studio tabs. */
  public readonly tradeoffTabs = TRADEOFF_TABS;

  /** Currently selected category in the trade-off studio (one table group at a time by default). */
  public readonly activeTradeoffCategory = signal<TradeoffCategory>('chassis');

  /** Dynamic hardware trade-off and safety analysis from WorkstationService. */
  public readonly activeCustomizationAnalysis = this.ws.activeCustomizationAnalysis;

  /** Gets GPU options for side-by-side comparison. */
  public get gpuOptions(): Array<GpuOptionConfig> {
    return this.ws.getGpuOptions();
  }

  /** Gets CPU Cooler options for aerodynamic & RPM comparison. */
  public get coolerOptions(): Array<CpuCoolerOptionConfig> {
    return this.ws.getCoolerOptions();
  }

  /** Gets CPU options for compute comparison. */
  public get cpuOptions(): Array<CpuOptionConfig> {
    return this.ws.getCpuOptions();
  }

  /** Gets Fan model options for RPM & static pressure comparison. */
  public get fanModelOptions(): Array<FanModelConfig> {
    return this.ws.getFanModelOptions();
  }

  /** Gets RAM options for memory upgrade comparison. */
  public get ramOptions(): Array<RamOptionConfig> {
    return this.ws.getRamOptions();
  }

  /**
   * Sets the component filter.
   *
   * @param filter - Target filter id.
   */
  public setFilter(filter: SpecFilterId): void {
    this.activeFilter.set(filter);
  }

  /** Sets category in the trade-off studio. */
  public setTradeoffCategory(category: TradeoffCategory): void {
    this.activeTradeoffCategory.set(category);
  }

  /**
   * Whether a card is expanded.
   *
   * @param name - Spec card name.
   */
  public isExpanded(name: string): boolean {
    return this.expanded().has(name);
  }

  /**
   * Expands or collapses a card in place.
   *
   * @param name - Spec card name.
   */
  public toggleExpanded(name: string): void {
    this.expanded.update((current: ReadonlySet<string>) => {
      const next: Set<string> = new Set(current);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  }

  /**
   * Hidden-content summary for the expand button, e.g. "4 more specs · 4 highlights".
   *
   * @param item - Spec card.
   */
  public moreLabel(item: WorkstationComponentSpec): string {
    const extra: number = Math.max(0, item.details.length - KEY_SPEC_COUNT);
    const parts: Array<string> = [];
    if (extra > 0) {
      parts.push(`${extra} ${this.labels.spec_more_specs}`);
    }
    if (item.features.length > 0) {
      parts.push(`${item.features.length} ${this.labels.spec_highlights.toLowerCase()}`);
    }
    return parts.join(' · ');
  }

  /**
   * Selects the matching part in the live simulation and navigates there.
   *
   * @param comp - Target component spec.
   */
  public inspectInSimulation(comp: WorkstationComponentSpec): void {
    this.ws.selectComponent(SIM_TARGET[comp.category] ?? 'cpu');
    this.router.navigate(['/workstation/simulation']);
  }

  /**
   * Converts hex color string to RGB.
   *
   * @param hex - Hex color.
   * @returns Comma-separated RGB string.
   */
  public hexToRgb(hex: string): string {
    const cleanHex: string = hex.replace('#', '');
    if (cleanHex.length === 3) {
      const r: number = parseInt(cleanHex.charAt(0) + cleanHex.charAt(0), 16);
      const g: number = parseInt(cleanHex.charAt(1) + cleanHex.charAt(1), 16);
      const b: number = parseInt(cleanHex.charAt(2) + cleanHex.charAt(2), 16);
      return `${r}, ${g}, ${b}`;
    }
    if (cleanHex.length === 6) {
      const r: number = parseInt(cleanHex.substring(0, 2), 16);
      const g: number = parseInt(cleanHex.substring(2, 4), 16);
      const b: number = parseInt(cleanHex.substring(4, 6), 16);
      return `${r}, ${g}, ${b}`;
    }
    return '99, 102, 241';
  }
}
