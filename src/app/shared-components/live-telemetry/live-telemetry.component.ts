import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  inject,
  signal
} from '@angular/core';

import { SupabaseService } from '@services/supabase.service';

type TelemetryMode = 'aws' | 'forecast' | 'ml';

interface AwsNode {
  id:    string;
  label: string;
  sub:   string;
  x:     number;
  y:     number;
  desc:  string;
}

/**
 * Interactive 3-mode live Canvas visualizer highlighting AWS Cloud Engineering,
 * Time-Series Data Analysis, and Applied ML Research convergence.
 */
@Component({
  selector: 'app-live-telemetry',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './live-telemetry.component.html',
  styleUrl: './live-telemetry.component.scss'
})
export class LiveTelemetryComponent implements AfterViewInit, OnDestroy {
  @ViewChild('vizCanvas', { static: false })
  private canvasRef?: ElementRef<HTMLCanvasElement>;

  /** Currently active visualization mode. */
  public readonly mode = signal<TelemetryMode>('aws');

  /** Contextual live caption updated by cursor hover or mode switch. */
  public readonly caption = signal<string>(
    'Hover a node to inspect Nafi\'s AWS serverless ingestion & GitHub CodeBuild CI/CD architecture.'
  );

  private readonly ngZone = inject(NgZone);
  private readonly supabase = inject(SupabaseService);

  private rafId: number | null = null;
  private resizeListener: (() => void) | null = null;
  private t: number = 0;
  private width: number = 760;
  private height: number = 240;
  private mouse = { x: -1, y: -1, inside: false };
  private reducedMotion: boolean = false;

  private readonly captions: Record<TelemetryMode, string> = {
    aws:      'Hover a node to inspect Nafi\'s AWS serverless ingestion & GitHub CodeBuild CI/CD architecture.',
    forecast: 'Move cursor across the chart to inspect Hybrid Holt-Winters + LSTM vs. observed SPI signal.',
    ml:       'Training convergence across Face-ete CNN (98.50%) & secondary benchmark (88.29%).'
  };

  private readonly awsNodes: Array<AwsNode> = [
    { id: 'gh',    label: 'GitHub',     sub: 'Source',    x: 0.11, y: 0.28, desc: 'GitHub Repo → triggers automated AWS CodeBuild frontend CI/CD' },
    { id: 'cb',    label: 'CodeBuild',  sub: 'CI/CD',     x: 0.36, y: 0.28, desc: 'AWS CodeBuild → builds & deploys Angular SPAs to S3 + CloudFront' },
    { id: 'cf',    label: 'CloudFront', sub: 'Route53',   x: 0.64, y: 0.28, desc: 'CloudFront + Route53 → custom client domains & global HTTPS CDN' },
    { id: 'apigw', label: 'API GW',     sub: 'REST',      x: 0.14, y: 0.72, desc: 'Amazon API Gateway → secure REST endpoints & HttpOnly session auth' },
    { id: 'lam',   label: 'Lambda',     sub: 'Python/JS', x: 0.44, y: 0.72, desc: 'AWS Lambda → serverless business logic & JSON ingestion pipelines' },
    { id: 'ddb',   label: 'DynamoDB',   sub: 'NoSQL',     x: 0.75, y: 0.56, desc: 'Amazon DynamoDB + PostgreSQL → low-latency operational & bidding stores' },
    { id: 'sqs',   label: 'S3 / SQS',   sub: 'Events',    x: 0.85, y: 0.82, desc: 'Amazon S3 + SQS/SNS → async event queues & automated PDF reports' }
  ];

  private readonly awsEdges: Array<[number, number, number]> = [
    [0, 1, 0.0],
    [1, 2, 0.35],
    [3, 4, 0.15],
    [4, 5, 0.55],
    [4, 6, 0.78],
    [2, 5, 0.45]
  ];

  public ngAfterViewInit(): void {
    this.reducedMotion = Boolean(
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    this.resizeCanvas();
    this.resizeListener = () => this.resizeCanvas();
    window.addEventListener('resize', this.resizeListener);

    if (!this.reducedMotion) {
      this.ngZone.runOutsideAngular(() => {
        const tick = (): void => {
          this.t += 0.016;
          this.drawFrame();
          this.rafId = window.requestAnimationFrame(tick);
        };
        this.rafId = window.requestAnimationFrame(tick);
      });
    }
  }

  public ngOnDestroy(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
    }
    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }
  }

  /**
   * Switches between AWS Pipeline, Forecast Signal, and ML Convergence modes.
   *
   * @param next - Target visualization mode
   */
  public setMode(next: TelemetryMode): void {
    this.mode.set(next);
    this.t = 0.05;
    this.caption.set(this.captions[next]);
    this.supabase.trackEvent('viz_mode', next);
    this.drawFrame();
  }

  /**
   * Tracks pointer coordinates over the canvas for interactive node/signal inspection.
   *
   * @param event - Mouse move event on the canvas
   */
  public onCanvasMove(event: MouseEvent): void {
    const canvas: HTMLCanvasElement | undefined = this.canvasRef?.nativeElement;
    if (!canvas) {
      return;
    }
    const rect: DOMRect = canvas.getBoundingClientRect();
    this.mouse.x = event.clientX - rect.left;
    this.mouse.y = event.clientY - rect.top;
    this.mouse.inside = true;
    if (this.reducedMotion) {
      this.drawFrame();
    }
  }

  /**
   * Resets pointer state when the cursor leaves the canvas.
   */
  public onCanvasLeave(): void {
    this.mouse.inside = false;
    this.caption.set(this.captions[this.mode()]);
    if (this.reducedMotion) {
      this.drawFrame();
    }
  }

  private resizeCanvas(): void {
    const canvas: HTMLCanvasElement | undefined = this.canvasRef?.nativeElement;
    if (!canvas || !canvas.parentElement) {
      return;
    }
    const rect: DOMRect = canvas.parentElement.getBoundingClientRect();
    this.width = Math.max(300, Math.round(rect.width || 760));
    this.height = 240;
    const dpr: number = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(this.width * dpr);
    canvas.height = Math.round(this.height * dpr);
    const ctx: CanvasRenderingContext2D | null = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    this.drawFrame();
  }

  private drawFrame(): void {
    const canvas: HTMLCanvasElement | undefined = this.canvasRef?.nativeElement;
    const ctx: CanvasRenderingContext2D | null = canvas ? canvas.getContext('2d') : null;
    if (!ctx) {
      return;
    }

    const isLight: boolean = document.documentElement.getAttribute('data-theme') === 'light';
    const colors = {
      bg:     isLight ? '#ffffff' : '#0f172a',
      ink:    isLight ? '#0f172a' : '#f1f5f9',
      muted:  isLight ? '#64748b' : '#94a3b8',
      line:   isLight ? '#cbd5e1' : '#1e293b',
      accent: isLight ? '#0284c7' : '#38bdf8',
      amber:  isLight ? '#d97706' : '#f59e0b'
    };

    ctx.clearRect(0, 0, this.width, this.height);

    // Subtle analytical coordinate grid
    ctx.strokeStyle = colors.line;
    ctx.globalAlpha = isLight ? 0.5 : 0.45;
    ctx.lineWidth = 1;
    for (let gx = 36; gx < this.width; gx += 48) {
      ctx.beginPath();
      ctx.moveTo(gx, 10);
      ctx.lineTo(gx, this.height - 18);
      ctx.stroke();
    }
    for (let gy = 28; gy < this.height - 14; gy += 40) {
      ctx.beginPath();
      ctx.moveTo(12, gy);
      ctx.lineTo(this.width - 12, gy);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const currentMode: TelemetryMode = this.mode();
    if (currentMode === 'aws') {
      this.drawAws(ctx, colors);
    } else if (currentMode === 'forecast') {
      this.drawForecast(ctx, colors);
    } else {
      this.drawMl(ctx, colors);
    }
  }

  private drawAws(
    ctx: CanvasRenderingContext2D,
    c: { bg: string; ink: string; muted: string; line: string; accent: string; amber: string }
  ): void {
    let hovered: AwsNode | null = null;

    this.awsEdges.forEach((edge: [number, number, number], idx: number) => {
      const a: AwsNode = this.awsNodes[edge[0]];
      const b: AwsNode = this.awsNodes[edge[1]];
      const ax: number = a.x * this.width;
      const ay: number = a.y * this.height;
      const bx: number = b.x * this.width;
      const by: number = b.y * this.height;
      const mx: number = (ax + bx) / 2;
      const my: number = (ay + by) / 2 - (idx % 2 === 0 ? 12 : -12);

      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(mx, my, bx, by);
      ctx.strokeStyle = idx < 2 ? c.amber : c.accent;
      ctx.globalAlpha = 0.42;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.globalAlpha = 1;

      const u: number = (this.t * 0.28 + edge[2]) % 1;
      const px: number = (1 - u) * (1 - u) * ax + 2 * (1 - u) * u * mx + u * u * bx;
      const py: number = (1 - u) * (1 - u) * ay + 2 * (1 - u) * u * my + u * u * by;

      ctx.beginPath();
      ctx.arc(px, py, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = idx < 2 ? c.amber : c.accent;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fillStyle = idx < 2 ? c.amber : c.accent;
      ctx.globalAlpha = 0.2;
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    const isCompact: boolean = this.width < 520;
    this.awsNodes.forEach((n: AwsNode, idx: number) => {
      const nx: number = n.x * this.width;
      const ny: number = n.y * this.height;
      const dist: number = this.mouse.inside ? Math.hypot(this.mouse.x - nx, this.mouse.y - ny) : 999;
      const isHot: boolean = dist < (isCompact ? 30 : 40);
      if (isHot) {
        hovered = n;
      }

      const rw: number = isCompact ? 62 : 82;
      const rh: number = isCompact ? 30 : 34;
      const rx: number = nx - rw / 2;
      const ry: number = ny - rh / 2;
      const accentCol: string = idx < 3 ? c.amber : c.accent;

      ctx.fillStyle = c.bg;
      ctx.strokeStyle = isHot ? accentCol : c.line;
      ctx.lineWidth = isHot ? 2 : 1.2;
      ctx.beginPath();
      ctx.roundRect(rx, ry, rw, rh, 7);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(rx + 8, ry + 9, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = accentCol;
      ctx.fill();

      ctx.fillStyle = c.ink;
      ctx.font = isCompact ? '600 8.5px "Fira Code", monospace' : '600 10.5px "Fira Code", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(n.label, nx + 2, ny - 1);

      ctx.fillStyle = c.muted;
      ctx.font = isCompact ? '500 7px "Fira Code", monospace' : '500 8.5px "Fira Code", monospace';
      ctx.fillText(n.sub, nx, ny + 10);
    });

    const nextCaption: string = hovered ? (hovered as AwsNode).desc : this.captions.aws;
    if (this.caption() !== nextCaption) {
      this.ngZone.run(() => this.caption.set(nextCaption));
    }
  }

  private drawForecast(
    ctx: CanvasRenderingContext2D,
    c: { bg: string; ink: string; muted: string; line: string; accent: string; amber: string }
  ): void {
    const padL = 28, padR = 18, padT = 28, padB = 28;
    const gw: number = this.width - padL - padR;
    const gh: number = this.height - padT - padB;
    const steps = 54;
    const obs: Array<number> = [];
    const pred: Array<number> = [];

    for (let i = 0; i <= steps; i++) {
      const u: number = i / steps;
      const phase: number = this.t * 0.7;
      const base: number = Math.sin(u * Math.PI * 3.1 + phase * 0.45) * 0.34 + Math.cos(u * Math.PI * 1.4 - phase * 0.2) * 0.16;
      const noise: number = Math.sin(i * 2.7 + 1.3) * 0.06;
      obs.push(0.5 + base + noise);
      pred.push(0.5 + base * 0.96);
    }

    const px = (i: number): number => padL + (i / steps) * gw;
    const py = (v: number): number => padT + (1 - v) * gh;

    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      ctx.lineTo(px(i), py(Math.min(0.96, pred[i] + 0.08)));
    }
    for (let j = steps; j >= 0; j--) {
      ctx.lineTo(px(j), py(Math.max(0.04, pred[j] - 0.08)));
    }
    ctx.closePath();
    ctx.fillStyle = c.accent;
    ctx.globalAlpha = 0.14;
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      if (i === 0) { ctx.moveTo(px(i), py(obs[i])); }
      else { ctx.lineTo(px(i), py(obs[i])); }
    }
    ctx.strokeStyle = c.amber;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      if (i === 0) { ctx.moveTo(px(i), py(pred[i])); }
      else { ctx.lineTo(px(i), py(pred[i])); }
    }
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    const isCompact: boolean = this.width < 520;
    ctx.font = isCompact ? '600 8.5px "Fira Code", monospace' : '600 10px "Fira Code", monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = c.accent;
    ctx.fillText(isCompact ? '— HW+LSTM' : '— Hybrid Holt-Winters + LSTM', padL, 16);
    ctx.fillStyle = c.amber;
    ctx.fillText(isCompact ? '-- Observed SPI' : '-- Observed SPI (1981–2025)', padL + (isCompact ? 96 : 205), 16);

    if (this.mouse.inside && this.mouse.x >= padL && this.mouse.x <= this.width - padR) {
      const idx: number = Math.max(0, Math.min(steps, Math.round(((this.mouse.x - padL) / gw) * steps)));
      const cx: number = px(idx);
      ctx.beginPath();
      ctx.moveTo(cx, padT);
      ctx.lineTo(cx, this.height - padB);
      ctx.strokeStyle = c.muted;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.arc(cx, py(pred[idx]), 4.5, 0, Math.PI * 2);
      ctx.fillStyle = c.accent;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, py(obs[idx]), 3.5, 0, Math.PI * 2);
      ctx.fillStyle = c.amber;
      ctx.fill();

      const spiPred: string = ((pred[idx] - 0.5) * 3.4).toFixed(2);
      const spiObs: string = ((obs[idx] - 0.5) * 3.4).toFixed(2);
      const resid: string = Math.abs(Number(spiObs) - Number(spiPred)).toFixed(2);
      const nextCaption: string = `Window #${idx + 1} · Observed SPI: ${spiObs} · Forecast: ${spiPred} · |Δ| ${resid}`;
      if (this.caption() !== nextCaption) {
        this.ngZone.run(() => this.caption.set(nextCaption));
      }
    }
  }

  private drawMl(
    ctx: CanvasRenderingContext2D,
    c: { bg: string; ink: string; muted: string; line: string; accent: string; amber: string }
  ): void {
    const padL = 38, padR = 22, padT = 28, padB = 28;
    const gw: number = this.width - padL - padR;
    const gh: number = this.height - padT - padB;
    const steps = 48;
    const progress: number = this.reducedMotion ? 1 : Math.min(1, (this.t * 0.25) % 1.35);
    const maxStep: number = Math.max(2, Math.floor(progress * steps));

    const fx = (i: number): number => padL + (i / steps) * gw;
    const fy = (pct: number): number => padT + (1 - pct / 100) * gh;

    ctx.beginPath();
    ctx.moveTo(padL, fy(98.5));
    ctx.lineTo(this.width - padR, fy(98.5));
    ctx.strokeStyle = c.accent;
    ctx.globalAlpha = 0.28;
    ctx.setLineDash([3, 3]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const acc1: number = 42 + (98.5 - 42) * (1 - Math.exp(-5.4 * (i / steps)));
      if (i === 0) { ctx.moveTo(fx(i), fy(acc1)); }
      else { ctx.lineTo(fx(i), fy(acc1)); }
    }
    ctx.strokeStyle = c.accent;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.beginPath();
    for (let j = 0; j <= maxStep; j++) {
      const acc2: number = 38 + (88.29 - 38) * (1 - Math.exp(-4.6 * (j / steps)));
      if (j === 0) { ctx.moveTo(fx(j), fy(acc2)); }
      else { ctx.lineTo(fx(j), fy(acc2)); }
    }
    ctx.strokeStyle = c.amber;
    ctx.lineWidth = 2;
    ctx.stroke();

    const uNow: number = maxStep / steps;
    const cur1: number = 42 + (98.5 - 42) * (1 - Math.exp(-5.4 * uNow));
    const cur2: number = 38 + (88.29 - 38) * (1 - Math.exp(-4.6 * uNow));

    ctx.beginPath();
    ctx.arc(fx(maxStep), fy(cur1), 4.5, 0, Math.PI * 2);
    ctx.fillStyle = c.accent;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(fx(maxStep), fy(cur2), 4.5, 0, Math.PI * 2);
    ctx.fillStyle = c.amber;
    ctx.fill();

    const isCompact: boolean = this.width < 520;
    ctx.font = isCompact ? '600 8.5px "Fira Code", monospace' : '600 10px "Fira Code", monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = c.accent;
    ctx.fillText(`Face-ete CNN: ${cur1.toFixed(1)}%`, padL, 16);
    ctx.fillStyle = c.amber;
    ctx.fillText(
      `${isCompact ? 'Bench' : 'Secondary Benchmark'}: ${cur2.toFixed(1)}%`,
      padL + (isCompact ? 128 : 165),
      16
    );

    ctx.fillStyle = c.muted;
    ctx.textAlign = 'right';
    ctx.fillText('100%', padL - 6, padT + 4);
    ctx.fillText('50%', padL - 6, padT + gh / 2 + 3);
    ctx.textAlign = 'center';
    ctx.fillText('Epoch 1', padL + 20, this.height - 8);
    ctx.fillText('Epoch 50', this.width - padR - 22, this.height - 8);
  }
}
