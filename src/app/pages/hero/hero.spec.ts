import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroComponent } from '@pages/hero/hero';
import { HeroSphereComponent } from '@shared-components/hero-sphere/hero-sphere.component';

describe('HeroComponent typing animation', () => {
  /**
   * Creates the hero without its canvas sphere, with a stubbed motion preference.
   *
   * @param reducedMotion - Whether the visitor prefers reduced motion
   * @returns The component fixture
   */
  function createHero(reducedMotion: boolean): ComponentFixture<HeroComponent> {
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: reducedMotion }));
    TestBed.overrideComponent(HeroComponent, { remove: { imports: [HeroSphereComponent] }, add: { schemas: [CUSTOM_ELEMENTS_SCHEMA] } });
    vi.useFakeTimers();
    return TestBed.createComponent(HeroComponent);
  }

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('types the name first, then the role', async () => {
    const hero: HeroComponent = createHero(false).componentInstance;
    expect(hero.nameTyped()).toBe(0);

    await vi.advanceTimersByTimeAsync(500);
    expect(hero.nameTyped()).toBe(1);
    expect(hero.isRoleActive()).toBe(false);

    await vi.advanceTimersByTimeAsync(10000);
    expect(hero.nameTyped()).toBe(hero.name.length);
    expect(hero.roleTyped()).toBe(hero.role.length);
    expect(hero.isTypingDone()).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('shows everything at once with reduced motion', () => {
    expect(createHero(true).componentInstance.isTypingDone()).toBe(true);
  });

  it('stops typing when the hero is destroyed', async () => {
    const fixture: ComponentFixture<HeroComponent> = createHero(false);
    await vi.advanceTimersByTimeAsync(500);
    fixture.destroy();
    await vi.advanceTimersByTimeAsync(10000);
    expect(fixture.componentInstance.nameTyped()).toBe(1);
  });
});
