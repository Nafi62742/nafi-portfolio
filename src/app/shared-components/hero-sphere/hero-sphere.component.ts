import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  effect,
  inject,
  ChangeDetectionStrategy
} from '@angular/core';

import { ThemeService } from '@services/theme.service';
import { TranslateService } from '@services/translate.service';

/**
 * Configuration interface for orbiting technology nodes.
 */
interface OrbitingTechNode {
  name: string;
  color: string;
  iconText: string;
  orbitRadiusRatio: number;
  speed: number;
  angle: number;
  tiltX: number;
  tiltY: number;
  tiltZ: number;
}

/**
 * Configuration interface for ambient constellation dust particles.
 */
interface AmbientParticle {
  x: number;
  y: number;
  z: number;
  radius: number;
  color: string;
  phase: number;
  speed: number;
}

/**
 * Static description of one orbital ring.
 */
interface RingSpec {
  radiusRatio: number;
  tiltX: number;
  tiltY: number;
  tiltZ: number;
  darkColor: string;
  lightColor: string;
  dashed: boolean;
}

/** Cos/sin pair of a view rotation, computed once per frame. */
interface ViewRotation {
  cx: number;
  sx: number;
  cy: number;
  sy: number;
}

const RING_SEGMENTS: number = 72;
const LATTICE_STEPS: number = 48;
const FOV: number = 550;
const DEG: number = Math.PI / 180;

/** Ring specs, drawn in this order in both the back and the front pass. */
const RINGS: ReadonlyArray<RingSpec> = [
  { radiusRatio: 1.62, tiltX: 68 * DEG,  tiltY: 20 * DEG, tiltZ: 0,        darkColor: 'rgba(212, 175, 55, 0.85)', lightColor: 'rgba(217, 119, 6, 0.9)',  dashed: false },
  { radiusRatio: 1.48, tiltX: 68 * DEG,  tiltY: 20 * DEG, tiltZ: 0,        darkColor: 'rgba(212, 175, 55, 0.25)', lightColor: 'rgba(217, 119, 6, 0.3)',  dashed: true },
  { radiusRatio: 2.05, tiltX: -45 * DEG, tiltY: 0,        tiltZ: 30 * DEG, darkColor: 'rgba(6, 182, 212, 0.85)',  lightColor: 'rgba(2, 132, 199, 0.9)',  dashed: false },
  { radiusRatio: 2.18, tiltX: -45 * DEG, tiltY: 0,        tiltZ: 30 * DEG, darkColor: 'rgba(6, 182, 212, 0.22)',  lightColor: 'rgba(2, 132, 199, 0.28)', dashed: true }
];

/**
 * Lightweight, high-performance 2D Canvas Technology Sphere component.
 * Replaces heavy WebGL/Three.js rendering with native HTML5 Canvas trigonometry.
 *
 * Key features:
 * - High-definition metallic core sphere with theme-adaptive specular highlights
 * - Dual 3D architectural orbital rings (Gold & Cyan) with authentic depth occlusion
 * - 6 Orbiting tech satellites (Angular, TypeScript, Node.js, AWS, Flutter, Docker)
 * - Drifting ambient constellation starfield
 * - Pointer parallax tilt & touch/mouse drag-to-rotate with smooth momentum damping
 *
 * Performance:
 * - All static geometry (tilted rings, lattice lines, satellite planes) is precomputed
 *   once; each frame only applies the view rotation, whose cos/sin are computed once
 * - Every ring and satellite is projected once per frame into reused typed arrays and
 *   shared by the back and front passes, so there is no per-frame garbage
 * - Satellite badges (glow + monogram) are cached sprites: no per-frame shadowBlur or
 *   text layout. Core gradients are cached until size or theme changes
 * - Time-based motion (same speed when frames drop), drawing capped near 60 fps
 * - Zone-isolated rendering, clamped DPR, pauses offscreen; with reduced motion the
 *   loop sleeps once the sphere is still
 */
@Component({
    selector: 'app-hero-sphere',
    imports: [],
    templateUrl: './hero-sphere.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './hero-sphere.component.scss'
})
export class HeroSphereComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvasRef', { static: true })
  private readonly canvasRef!: ElementRef<HTMLCanvasElement>;

  @ViewChild('containerRef', { static: true })
  private readonly containerRef!: ElementRef<HTMLDivElement>;

  private readonly ngZone: NgZone = inject(NgZone);
  private readonly themeService: ThemeService = inject(ThemeService);
  private readonly platformId: object = inject(PLATFORM_ID);
  public readonly t: TranslateService = inject(TranslateService);

  private ctx: CanvasRenderingContext2D | null = null;
  private animFrameId: number | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private isVisible: boolean = true;
  private lastTimestamp: number = 0;
  private dpr: number = 1;
  private cssWidth: number = 440;
  private cssHeight: number = 440;
  private isDark: boolean = false;

  // Interaction & rotation state
  private currentRotX: number = 0;
  private currentRotY: number = 0;
  private targetRotX: number = 0;
  private targetRotY: number = 0;
  private autoRotY: number = 0;
  private isDragging: boolean = false;
  private prevPointerX: number = 0;
  private prevPointerY: number = 0;
  private prefersReducedMotion: boolean = false;

  // Tech satellites mapped to orbital planes
  private readonly techNodes: OrbitingTechNode[] = [
    {
      name: 'Angular',
      color: '#E23237',
      iconText: 'NG',
      orbitRadiusRatio: 1.62,
      speed: 0.0032,
      angle: 0,
      tiltX: (68 * Math.PI) / 180,
      tiltY: (20 * Math.PI) / 180,
      tiltZ: 0
    },
    {
      name: 'TypeScript',
      color: '#3178C6',
      iconText: 'TS',
      orbitRadiusRatio: 1.62,
      speed: 0.0032,
      angle: (Math.PI * 2) / 3,
      tiltX: (68 * Math.PI) / 180,
      tiltY: (20 * Math.PI) / 180,
      tiltZ: 0
    },
    {
      name: 'Node.js',
      color: '#22c55e',
      iconText: 'JS',
      orbitRadiusRatio: 1.62,
      speed: 0.0032,
      angle: (Math.PI * 4) / 3,
      tiltX: (68 * Math.PI) / 180,
      tiltY: (20 * Math.PI) / 180,
      tiltZ: 0
    },
    {
      name: 'AWS',
      color: '#FF9900',
      iconText: 'AWS',
      orbitRadiusRatio: 2.05,
      speed: -0.0024,
      angle: Math.PI * 0.25,
      tiltX: (-45 * Math.PI) / 180,
      tiltY: 0,
      tiltZ: (30 * Math.PI) / 180
    },
    {
      name: 'Flutter',
      color: '#0284c7',
      iconText: 'FL',
      orbitRadiusRatio: 2.05,
      speed: -0.0024,
      angle: Math.PI * 0.92,
      tiltX: (-45 * Math.PI) / 180,
      tiltY: 0,
      tiltZ: (30 * Math.PI) / 180
    },
    {
      name: 'Docker',
      color: '#0ea5e9',
      iconText: 'DK',
      orbitRadiusRatio: 2.05,
      speed: -0.0024,
      angle: Math.PI * 1.58,
      tiltX: (-45 * Math.PI) / 180,
      tiltY: 0,
      tiltZ: (30 * Math.PI) / 180
    }
  ];

  // Subtle ambient background particles
  private readonly particles: AmbientParticle[] = Array.from(
    { length: 22 },
    (_: unknown, i: number): AmbientParticle => ({
      x: (Math.random() - 0.5) * 520,
      y: (Math.random() - 0.5) * 520,
      z: (Math.random() - 0.5) * 380,
      radius: 1.0 + Math.random() * 1.4,
      color: i % 2 === 0 ? '#d4af37' : '#06b6d4',
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.02
    })
  );

  // ── Precomputed geometry (unit radius, after the fixed tilt) ──
  /** Per ring: [x, y, z] × (RING_SEGMENTS + 1), tilted, unit radius. */
  private readonly ringUnit: Float32Array[] = RINGS.map((r: RingSpec): Float32Array => this.buildTiltedCircle(r.tiltX, r.tiltY, r.tiltZ));
  /** Per ring: projected [x, y, z] for the current frame (shared by both passes). */
  private readonly ringProjected: Float32Array[] = RINGS.map((): Float32Array => new Float32Array((RING_SEGMENTS + 1) * 3));
  /** Per satellite: the two tilted plane axes, [ax, ay, az, bx, by, bz]. */
  private readonly nodeAxes: Float32Array[] = this.techNodes.map((n: OrbitingTechNode): Float32Array => {
    const a: [number, number, number] = this.rotatePoint(1, 0, 0, n.tiltX, n.tiltY, n.tiltZ);
    const b: [number, number, number] = this.rotatePoint(0, 0, 1, n.tiltX, n.tiltY, n.tiltZ);
    return new Float32Array([a[0], a[1], a[2], b[0], b[1], b[2]]);
  });
  /** Per satellite: projected [x, y, z, scale] for the current frame. */
  private readonly nodeProjected: Float32Array = new Float32Array(this.techNodes.length * 4);
  /** Lattice polylines (5 latitudes + 6 meridians) on the unit sphere. */
  private readonly latticeUnit: Float32Array[] = this.buildLattice();

  // ── Cached render resources ──
  private badgeSprites: HTMLCanvasElement[] = [];
  private badgeSpriteKey: string = '';
  private readonly badgeHalf: number = 30;
  private gradientKey: string = '';
  private auraGradient: CanvasGradient | null = null;
  private coreGradient: CanvasGradient | null = null;

  /** Bound pointer event listeners for cleanup */
  private readonly onPointerMoveBound = (e: MouseEvent | TouchEvent): void => this.handlePointerMove(e);
  private readonly onPointerDownBound = (e: MouseEvent | TouchEvent): void => this.handlePointerDown(e);
  private readonly onPointerUpBound = (): void => this.handlePointerUp();

  constructor() {
    // Track the theme without reading the service every frame; wakes a sleeping loop.
    effect((): void => {
      this.isDark = this.themeService.isDark;
      this.ngZone.runOutsideAngular((): void => this.ensureLoop());
    });
  }

  /**
   * Initializes canvas animation and listeners after view mounting.
   *
   * @returns void
   */
  public ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (typeof window !== 'undefined' && window.matchMedia) {
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    this.ngZone.runOutsideAngular((): void => {
      this.initCanvas();
      this.initEventListeners();
      this.initObservers();

      // Badge monograms are baked into sprites: rebuild once web fonts are ready.
      document.fonts?.ready.then((): void => {
        this.badgeSpriteKey = '';
        this.ensureLoop();
      });

      this.ensureLoop();
    });
  }

  /**
   * Cleans up animation frame, observers, and DOM event listeners.
   *
   * @returns void
   */
  public ngOnDestroy(): void {
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }

    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }

    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }

    this.removeEventListeners();
    this.ctx = null;
  }

  /**
   * Acquires the 2D rendering context and configures initial dimensions.
   *
   * @returns void
   */
  private initCanvas(): void {
    const canvas: HTMLCanvasElement = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d', { alpha: true });

    const container: HTMLDivElement = this.containerRef.nativeElement;
    const initialWidth: number = container.clientWidth || 440;
    const initialHeight: number = container.clientHeight || 440;
    this.updateCanvasDimensions(initialWidth, initialHeight);
  }

  /**
   * Updates canvas pixel buffer and logical resolution while capping DPR.
   *
   * @param cssWidth - Measured container client width
   * @param cssHeight - Measured container client height
   * @returns void
   */
  private updateCanvasDimensions(cssWidth: number, cssHeight: number): void {
    this.cssWidth = cssWidth;
    this.cssHeight = cssHeight;
    const rawDpr: number = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    this.dpr = Math.min(rawDpr, 1.5);

    const canvas: HTMLCanvasElement = this.canvasRef.nativeElement;
    canvas.width = Math.round(cssWidth * this.dpr);
    canvas.height = Math.round(cssHeight * this.dpr);
  }

  /**
   * Attaches pointer and touch listeners for interactive rotation and dragging.
   *
   * @returns void
   */
  private initEventListeners(): void {
    const container: HTMLDivElement = this.containerRef.nativeElement;

    container.addEventListener('mousemove', this.onPointerMoveBound, { passive: true });
    container.addEventListener('mousedown', this.onPointerDownBound);
    window.addEventListener('mouseup', this.onPointerUpBound);

    container.addEventListener('touchmove', this.onPointerMoveBound, { passive: true });
    container.addEventListener('touchstart', this.onPointerDownBound, { passive: true });
    window.addEventListener('touchend', this.onPointerUpBound);
  }

  /**
   * Detaches all bound pointer and touch listeners.
   *
   * @returns void
   */
  private removeEventListeners(): void {
    const container: HTMLDivElement | null = this.containerRef?.nativeElement;
    if (container) {
      container.removeEventListener('mousemove', this.onPointerMoveBound);
      container.removeEventListener('mousedown', this.onPointerDownBound);
      container.removeEventListener('touchmove', this.onPointerMoveBound);
      container.removeEventListener('touchstart', this.onPointerDownBound);
    }
    window.removeEventListener('mouseup', this.onPointerUpBound);
    window.removeEventListener('touchend', this.onPointerUpBound);
  }

  /**
   * Sets up ResizeObserver for container resizing and IntersectionObserver for offscreen pausing.
   *
   * @returns void
   */
  private initObservers(): void {
    const container: HTMLDivElement = this.containerRef.nativeElement;

    this.resizeObserver = new ResizeObserver((entries: ResizeObserverEntry[]): void => {
      const rect: DOMRectReadOnly = entries[entries.length - 1].contentRect;
      if (rect.width > 0 && rect.height > 0) {
        this.updateCanvasDimensions(rect.width, rect.height);
        this.ensureLoop();
      }
    });
    this.resizeObserver.observe(container);

    this.intersectionObserver = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]): void => {
        this.isVisible = entries[entries.length - 1].isIntersecting;
        this.ensureLoop();
      },
      { threshold: 0.05 }
    );
    this.intersectionObserver.observe(container);
  }

  /**
   * Starts the render loop if it is not running and the sphere is on screen.
   *
   * @returns void
   */
  private ensureLoop(): void {
    if (this.animFrameId === null && this.isVisible && this.ctx) {
      this.lastTimestamp = 0;
      this.animFrameId = requestAnimationFrame(this.render);
    }
  }

  /**
   * Handles pointer motion for interactive 3D parallax tilt and drag rotation.
   *
   * @param e - Mouse or touch event
   * @returns void
   */
  private handlePointerMove(e: MouseEvent | TouchEvent): void {
    const isTouch: boolean = 'touches' in e;
    const clientX: number = isTouch ? (e as TouchEvent).touches[0].clientX : (e as MouseEvent).clientX;
    const clientY: number = isTouch ? (e as TouchEvent).touches[0].clientY : (e as MouseEvent).clientY;

    if (this.isDragging) {
      const deltaX: number = clientX - this.prevPointerX;
      const deltaY: number = clientY - this.prevPointerY;
      this.targetRotY += deltaX * 0.008;
      this.targetRotX += deltaY * 0.008;
      this.prevPointerX = clientX;
      this.prevPointerY = clientY;
    } else {
      // Mouse: offsetX/Y avoid a layout read (the canvas fills the container exactly).
      let nx: number;
      let ny: number;
      if (isTouch) {
        const rect: DOMRect = this.containerRef.nativeElement.getBoundingClientRect();
        nx = ((clientX - rect.left) / rect.width) * 2 - 1;
        ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
      } else {
        nx = ((e as MouseEvent).offsetX / this.cssWidth) * 2 - 1;
        ny = -(((e as MouseEvent).offsetY / this.cssHeight) * 2 - 1);
      }
      this.targetRotX = -ny * 0.28;
      this.targetRotY = nx * 0.38;
    }
    this.ensureLoop();
  }

  /**
   * Initiates drag rotation interaction.
   *
   * @param e - Mouse or touch event
   * @returns void
   */
  private handlePointerDown(e: MouseEvent | TouchEvent): void {
    this.isDragging = true;
    this.prevPointerX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    this.prevPointerY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    this.ensureLoop();
  }

  /**
   * Concludes drag rotation interaction.
   *
   * @returns void
   */
  private handlePointerUp(): void {
    this.isDragging = false;
  }

  /**
   * Rotates a 3D coordinate around X, Y, and Z axes sequentially.
   * Used only for one-time geometry precomputation.
   *
   * @returns Transformed 3D coordinate tuple [x, y, z]
   */
  private rotatePoint(
    x: number,
    y: number,
    z: number,
    rx: number,
    ry: number,
    rz: number
  ): [number, number, number] {
    const cosRx: number = Math.cos(rx);
    const sinRx: number = Math.sin(rx);
    const y1: number = y * cosRx - z * sinRx;
    const z1: number = y * sinRx + z * cosRx;

    const cosRy: number = Math.cos(ry);
    const sinRy: number = Math.sin(ry);
    const x2: number = x * cosRy + z1 * sinRy;
    const z2: number = -x * sinRy + z1 * cosRy;

    const cosRz: number = Math.cos(rz);
    const sinRz: number = Math.sin(rz);
    const x3: number = x2 * cosRz - y1 * sinRz;
    const y3: number = x2 * sinRz + y1 * cosRz;

    return [x3, y3, z2];
  }

  /**
   * Precomputes a unit circle (in the XZ plane) after a fixed tilt.
   *
   * @returns Flat [x, y, z] array of RING_SEGMENTS + 1 points
   */
  private buildTiltedCircle(tiltX: number, tiltY: number, tiltZ: number): Float32Array {
    const out: Float32Array = new Float32Array((RING_SEGMENTS + 1) * 3);
    for (let i: number = 0; i <= RING_SEGMENTS; i++) {
      const theta: number = (i / RING_SEGMENTS) * Math.PI * 2;
      const p: [number, number, number] = this.rotatePoint(Math.cos(theta), 0, Math.sin(theta), tiltX, tiltY, tiltZ);
      out[i * 3] = p[0];
      out[i * 3 + 1] = p[1];
      out[i * 3 + 2] = p[2];
    }
    return out;
  }

  /**
   * Precomputes the lattice polylines on the unit sphere.
   *
   * @returns One flat [x, y, z] array per latitude/meridian line
   */
  private buildLattice(): Float32Array[] {
    const lines: Float32Array[] = [];

    const latitudes: number[] = [-50, -25, 0, 25, 50];
    for (let l: number = 0; l < latitudes.length; l++) {
      const latRad: number = (latitudes[l] * Math.PI) / 180;
      const rSlice: number = Math.cos(latRad);
      const ySlice: number = Math.sin(latRad);
      const line: Float32Array = new Float32Array((LATTICE_STEPS + 1) * 3);
      for (let s: number = 0; s <= LATTICE_STEPS; s++) {
        const lonRad: number = (s / LATTICE_STEPS) * Math.PI * 2;
        line[s * 3] = rSlice * Math.cos(lonRad);
        line[s * 3 + 1] = ySlice;
        line[s * 3 + 2] = rSlice * Math.sin(lonRad);
      }
      lines.push(line);
    }

    const meridians: number[] = [0, 30, 60, 90, 120, 150];
    for (let m: number = 0; m < meridians.length; m++) {
      const mAngle: number = (meridians[m] * Math.PI) / 180;
      const line: Float32Array = new Float32Array((LATTICE_STEPS + 1) * 3);
      for (let s: number = 0; s <= LATTICE_STEPS; s++) {
        const latRad: number = -Math.PI / 2 + (s / LATTICE_STEPS) * Math.PI;
        line[s * 3] = Math.cos(latRad) * Math.sin(mAngle);
        line[s * 3 + 1] = Math.sin(latRad);
        line[s * 3 + 2] = Math.cos(latRad) * Math.cos(mAngle);
      }
      lines.push(line);
    }

    return lines;
  }

  /**
   * Cos/sin of a view rotation (X then Y; the Z term of the original transform is always 0).
   */
  private viewRotation(rx: number, ry: number): ViewRotation {
    return { cx: Math.cos(rx), sx: Math.sin(rx), cy: Math.cos(ry), sy: Math.sin(ry) };
  }

  /**
   * Main rendering loop using pure 2D Canvas and mathematical depth sorting.
   *
   * @returns void
   */
  private render = (now: number): void => {
    this.animFrameId = null;
    const ctx: CanvasRenderingContext2D | null = this.ctx;
    if (!ctx || !this.isVisible) {
      return;
    }

    if (this.lastTimestamp > 0 && now - this.lastTimestamp < 14) {
      this.animFrameId = requestAnimationFrame(this.render);
      return;
    }
    // Motion constants are per 60 fps frame; scale them by elapsed time.
    const f: number = this.lastTimestamp > 0 ? Math.min((now - this.lastTimestamp) / (1000 / 60), 3) : 1;
    this.lastTimestamp = now;

    // Smooth rotational damping (frame-rate independent form of `+= diff * 0.06`)
    const damp: number = 1 - Math.pow(1 - 0.06, f);
    this.currentRotX += (this.targetRotX - this.currentRotX) * damp;
    this.currentRotY += (this.targetRotY - this.currentRotY) * damp;

    if (!this.prefersReducedMotion) {
      this.autoRotY += 0.0016 * f;
      for (let i: number = 0; i < this.techNodes.length; i++) {
        this.techNodes[i].angle += this.techNodes[i].speed * f;
      }
    }

    const cx: number = this.cssWidth / 2;
    const cy: number = this.cssHeight / 2;
    const baseRadius: number = Math.min(this.cssWidth, this.cssHeight) * 0.21;
    const isDark: boolean = this.isDark;

    this.ensureBadgeSprites(isDark);
    this.ensureGradients(ctx, cx, cy, baseRadius, isDark);

    // View rotations, computed once per frame
    const orbitRot: ViewRotation = this.viewRotation(this.currentRotX, this.currentRotY + this.autoRotY * 0.5);
    const latticeRot: ViewRotation = this.viewRotation(this.currentRotX, this.currentRotY + this.autoRotY);

    // Project every ring and satellite once; both passes reuse the result
    for (let r: number = 0; r < RINGS.length; r++) {
      this.projectRing(r, baseRadius * RINGS[r].radiusRatio, orbitRot, cx, cy);
    }
    this.projectSatellites(baseRadius, orbitRot, cx, cy);

    // Clear frame
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);

    // 1. Background ambient particles
    this.drawBackgroundParticles(ctx, cx, cy, f);

    // 2. PASS 1 (Behind Sphere: Z < 0): Back segments of rings and satellites
    for (let r: number = 0; r < RINGS.length; r++) {
      this.drawRing(ctx, r, isDark, true);
    }
    this.drawSatellites(ctx, true);

    // 3. PASS 2 (Center Core Sphere: Z = 0): Central metallic sphere & wireframe lattice
    this.drawCoreSphere(ctx, cx, cy, baseRadius, isDark);
    this.drawWireframeLattice(ctx, cx, cy, baseRadius, isDark, latticeRot);

    // 4. PASS 3 (In Front of Sphere: Z >= 0): Front segments of rings and satellites
    for (let r: number = 0; r < RINGS.length; r++) {
      this.drawRing(ctx, r, isDark, false);
    }
    this.drawSatellites(ctx, false);

    // With reduced motion nothing moves on its own: sleep once the damping has settled.
    const settled: boolean = this.prefersReducedMotion
      && !this.isDragging
      && Math.abs(this.targetRotX - this.currentRotX) < 1e-4
      && Math.abs(this.targetRotY - this.currentRotY) < 1e-4;
    if (!settled) {
      this.animFrameId = requestAnimationFrame(this.render);
    }
  };

  /**
   * Projects one ring into its reusable buffer.
   */
  private projectRing(index: number, radius: number, rot: ViewRotation, cx: number, cy: number): void {
    const src: Float32Array = this.ringUnit[index];
    const out: Float32Array = this.ringProjected[index];
    for (let i: number = 0; i <= RING_SEGMENTS; i++) {
      const x: number = src[i * 3] * radius;
      const y: number = src[i * 3 + 1] * radius;
      const z: number = src[i * 3 + 2] * radius;
      const y1: number = y * rot.cx - z * rot.sx;
      const z1: number = y * rot.sx + z * rot.cx;
      const x2: number = x * rot.cy + z1 * rot.sy;
      const z2: number = -x * rot.sy + z1 * rot.cy;
      const scale: number = FOV / Math.max(10, FOV - z2);
      out[i * 3] = cx + x2 * scale;
      out[i * 3 + 1] = cy + y1 * scale;
      out[i * 3 + 2] = z2;
    }
  }

  /**
   * Projects every satellite into the reusable buffer [x, y, z, scale].
   */
  private projectSatellites(baseRadius: number, rot: ViewRotation, cx: number, cy: number): void {
    for (let i: number = 0; i < this.techNodes.length; i++) {
      const node: OrbitingTechNode = this.techNodes[i];
      const ax: Float32Array = this.nodeAxes[i];
      const r: number = baseRadius * node.orbitRadiusRatio;
      const c: number = Math.cos(node.angle) * r;
      const s: number = Math.sin(node.angle) * r;
      const x: number = c * ax[0] + s * ax[3];
      const y: number = c * ax[1] + s * ax[4];
      const z: number = c * ax[2] + s * ax[5];
      const y1: number = y * rot.cx - z * rot.sx;
      const z1: number = y * rot.sx + z * rot.cx;
      const x2: number = x * rot.cy + z1 * rot.sy;
      const z2: number = -x * rot.sy + z1 * rot.cy;
      const scale: number = FOV / Math.max(10, FOV - z2);
      this.nodeProjected[i * 4] = cx + x2 * scale;
      this.nodeProjected[i * 4 + 1] = cy + y1 * scale;
      this.nodeProjected[i * 4 + 2] = z2;
      this.nodeProjected[i * 4 + 3] = scale;
    }
  }

  /**
   * Draws drifting ambient constellation particles in 3D space.
   */
  private drawBackgroundParticles(ctx: CanvasRenderingContext2D, cx: number, cy: number, f: number): void {
    const rot: ViewRotation = this.viewRotation(this.currentRotX * 0.4, this.currentRotY * 0.4 + this.autoRotY * 0.3);
    for (let i: number = 0; i < this.particles.length; i++) {
      const p: AmbientParticle = this.particles[i];
      p.phase += p.speed * f;

      const y1: number = p.y * rot.cx - p.z * rot.sx;
      const z1: number = p.y * rot.sx + p.z * rot.cx;
      const x2: number = p.x * rot.cy + z1 * rot.sy;
      const z2: number = -p.x * rot.sy + z1 * rot.cy;
      const scale: number = FOV / Math.max(10, FOV - z2);

      const alpha: number = 0.2 + 0.2 * Math.sin(p.phase);
      ctx.beginPath();
      ctx.arc(cx + x2 * scale, cy + y1 * scale, p.radius * scale, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0.1, Math.min(1, alpha));
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /**
   * Strokes the back (z < -6) or front segments of a pre-projected ring.
   */
  private drawRing(ctx: CanvasRenderingContext2D, index: number, isDark: boolean, isBehindPass: boolean): void {
    const spec: RingSpec = RINGS[index];
    const pts: Float32Array = this.ringProjected[index];

    ctx.strokeStyle = isDark ? spec.darkColor : spec.lightColor;
    ctx.lineWidth = spec.dashed ? 1 : 2;
    ctx.setLineDash(spec.dashed ? [4, 6] : []);

    let inSubpath: boolean = false;
    ctx.beginPath();
    for (let i: number = 0; i < RING_SEGMENTS; i++) {
      const avgZ: number = (pts[i * 3 + 2] + pts[i * 3 + 5]) / 2;
      const isMatch: boolean = isBehindPass ? avgZ < -6 : avgZ >= -6;
      if (isMatch) {
        if (!inSubpath) {
          ctx.moveTo(pts[i * 3], pts[i * 3 + 1]);
          inSubpath = true;
        }
        ctx.lineTo(pts[i * 3 + 3], pts[i * 3 + 4]);
      } else {
        inSubpath = false;
      }
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }

  /**
   * Caches the aura and core gradients until the size or theme changes.
   */
  private ensureGradients(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, isDark: boolean): void {
    const key: string = `${cx}|${cy}|${radius}|${isDark}`;
    if (key === this.gradientKey && this.auraGradient && this.coreGradient) {
      return;
    }
    this.gradientKey = key;

    const aura: CanvasGradient = ctx.createRadialGradient(cx, cy, radius * 0.7, cx, cy, radius * 1.55);
    if (isDark) {
      aura.addColorStop(0, 'rgba(99, 102, 241, 0.22)');
      aura.addColorStop(0.5, 'rgba(6, 182, 212, 0.12)');
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else {
      aura.addColorStop(0, 'rgba(99, 102, 241, 0.14)');
      aura.addColorStop(0.5, 'rgba(6, 182, 212, 0.08)');
      aura.addColorStop(1, 'rgba(255, 255, 255, 0)');
    }
    this.auraGradient = aura;

    const core: CanvasGradient = ctx.createRadialGradient(
      cx - radius * 0.32, cy - radius * 0.32, radius * 0.05,
      cx, cy, radius
    );
    if (isDark) {
      core.addColorStop(0, '#334155');
      core.addColorStop(0.2, '#1e293b');
      core.addColorStop(0.65, '#0f172a');
      core.addColorStop(1, '#020617');
    } else {
      core.addColorStop(0, '#ffffff');
      core.addColorStop(0.25, '#f1f5f9');
      core.addColorStop(0.7, '#cbd5e1');
      core.addColorStop(1, '#64748b');
    }
    this.coreGradient = core;
  }

  /**
   * Renders the central metallic core sphere with radial energy aura and specular gradient.
   */
  private drawCoreSphere(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, isDark: boolean): void {
    // 1. Soft atmospheric energy glow behind the core
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.55, 0, Math.PI * 2);
    ctx.fillStyle = this.auraGradient as CanvasGradient;
    ctx.fill();

    // 2. Metallic core sphere with specular gradient
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = this.coreGradient as CanvasGradient;
    ctx.fill();

    // 3. Delicate metallic specular rim
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = isDark ? 'rgba(212, 175, 55, 0.35)' : 'rgba(217, 119, 6, 0.4)';
    ctx.stroke();
  }

  /**
   * Renders the rotating wireframe lattice over the front hemisphere.
   */
  private drawWireframeLattice(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    radius: number,
    isDark: boolean,
    rot: ViewRotation
  ): void {
    ctx.strokeStyle = isDark ? 'rgba(212, 175, 55, 0.22)' : 'rgba(180, 83, 9, 0.24)';
    ctx.lineWidth = 1;

    for (let l: number = 0; l < this.latticeUnit.length; l++) {
      const line: Float32Array = this.latticeUnit[l];
      let inPath: boolean = false;
      ctx.beginPath();
      for (let s: number = 0; s <= LATTICE_STEPS; s++) {
        const x: number = line[s * 3] * radius;
        const y: number = line[s * 3 + 1] * radius;
        const z: number = line[s * 3 + 2] * radius;
        const y1: number = y * rot.cx - z * rot.sx;
        const z1: number = y * rot.sx + z * rot.cx;
        const z2: number = -x * rot.sy + z1 * rot.cy;

        if (z2 > 0) {
          const x2: number = x * rot.cy + z1 * rot.sy;
          const scale: number = FOV / Math.max(10, FOV - z2);
          const px: number = cx + x2 * scale;
          const py: number = cy + y1 * scale;
          if (!inPath) {
            ctx.moveTo(px, py);
            inPath = true;
          } else {
            ctx.lineTo(px, py);
          }
        } else {
          inPath = false;
        }
      }
      ctx.stroke();
    }
  }

  /**
   * Builds the badge sprites (glow, disc, border, monogram) for the current theme.
   * Drawn at 1.6× the device resolution so they stay crisp when enlarged by perspective.
   */
  private ensureBadgeSprites(isDark: boolean): void {
    const key: string = `${isDark}|${this.dpr}`;
    if (key === this.badgeSpriteKey) {
      return;
    }
    this.badgeSpriteKey = key;

    const res: number = this.dpr * 1.6;
    const half: number = this.badgeHalf;
    const px: number = Math.ceil(half * 2 * res);

    this.badgeSprites = this.techNodes.map((node: OrbitingTechNode): HTMLCanvasElement => {
      const canvas: HTMLCanvasElement = document.createElement('canvas');
      canvas.width = canvas.height = px;
      const c: CanvasRenderingContext2D = canvas.getContext('2d') as CanvasRenderingContext2D;
      c.scale(res, res);

      // shadowBlur ignores the transform: scale it so the on-screen glow matches 9 device px.
      c.shadowColor = node.color;
      c.shadowBlur = (9 * res) / this.dpr;

      c.beginPath();
      c.arc(half, half, 18, 0, Math.PI * 2);
      c.fillStyle = isDark ? '#0b111e' : '#ffffff';
      c.fill();

      c.lineWidth = 2;
      c.strokeStyle = node.color;
      c.stroke();

      c.shadowBlur = 0;
      c.font = 'bold 11px "Space Grotesk", "Inter", sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = isDark ? '#f8fafc' : '#0f172a';
      c.fillText(node.iconText, half, half + 0.5);
      return canvas;
    });
  }

  /**
   * Draws the cached satellite badges for the back (z < -6) or front pass.
   */
  private drawSatellites(ctx: CanvasRenderingContext2D, isBehindPass: boolean): void {
    ctx.globalAlpha = isBehindPass ? 0.6 : 1.0;
    for (let i: number = 0; i < this.techNodes.length; i++) {
      const z: number = this.nodeProjected[i * 4 + 2];
      const isMatch: boolean = isBehindPass ? z < -6 : z >= -6;
      if (!isMatch) {
        continue;
      }
      const x: number = this.nodeProjected[i * 4];
      const y: number = this.nodeProjected[i * 4 + 1];
      // Matches the original badge size: max(13, round(18 * scale)) radius
      const badgeR: number = Math.max(13, Math.round(18 * this.nodeProjected[i * 4 + 3]));
      const size: number = (this.badgeHalf * 2 * badgeR) / 18;
      ctx.drawImage(this.badgeSprites[i], x - size / 2, y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
  }
}
