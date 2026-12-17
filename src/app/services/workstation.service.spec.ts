import { TestBed } from '@angular/core/testing';

import { AirflowConditionReport } from '@models/workstation.models';
import { WorkstationService } from '@services/workstation.service';

describe('WorkstationService', () => {
  let service: WorkstationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WorkstationService);
  });

  it('starts with nothing staged', () => {
    expect(service.hasAnyPendingChange()).toBeFalse();
  });

  it('stages a change without touching the live simulation until it is applied', () => {
    service.stageSpeedProfile('turbo');

    expect(service.hasPendingSpeedChange()).toBeTrue();
    expect(service.appliedSpeedProfile()).toBe('balanced');

    service.applyAllPendingChanges();

    expect(service.appliedSpeedProfile()).toBe('turbo');
    expect(service.hasAnyPendingChange()).toBeFalse();
  });

  it('discards staged changes back to the applied state', () => {
    service.stageLayout('matrexx-40');
    service.stageTopFan('rearTop', 'exhaust');

    service.discardPendingChanges();

    expect(service.stagedLayoutId()).toBe(service.appliedLayoutId());
    expect(service.stagedTopRearFan()).toBe(service.appliedTopRearFan());
    expect(service.hasAnyPendingChange()).toBeFalse();
  });

  it('selects a fan that exists in the new chassis when a layout is applied', () => {
    service.stageLayout('maxcool-mc5');
    service.applyAllPendingChanges();

    const layout = service.getAirflowLayouts().find(l => l.id === 'maxcool-mc5');
    expect(layout).toBeDefined();
    expect(service.selectedFan()?.id).toBe(layout?.fans[0].id);
  });

  it('reports net pressure as intake minus exhaust', () => {
    expect(service.netPressureCfm()).toBe(service.dynamicIntakeCfm() - service.dynamicExhaustCfm());
  });

  it('adds airflow when a top fan is switched to exhaust', () => {
    const exhaustBefore: number = service.dynamicExhaustCfm();

    service.stageTopFan('rearTop', 'exhaust');
    service.applyAllPendingChanges();

    expect(service.dynamicExhaustCfm()).toBeGreaterThan(exhaustBefore);
  });

  it('builds a condition report for every layout and speed profile', () => {
    for (const layout of service.getAirflowLayouts()) {
      for (const profile of service.getSpeedProfiles()) {
        const report: AirflowConditionReport = service.getConditionReport('off', 'off', profile.profile, layout.id);
        expect(report).withContext(`${layout.id} / ${profile.profile}`).toBeTruthy();
      }
    }
  });

  it('loads a different spec sheet when the rig preset changes', () => {
    const leoSpecs: string = JSON.stringify(service.getWorkstationSpecs());

    service.selectRigPreset('maxcool-mc5');

    expect(service.activeRigId()).toBe('maxcool-mc5');
    expect(JSON.stringify(service.getWorkstationSpecs())).not.toBe(leoSpecs);
  });
});
