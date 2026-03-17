import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LiquidGlassDividerComponent, LiquidGlassIconComponent } from 'angular-liquid-glass';

@Component({
  standalone: true,
  selector: 'app-icons-sample',
  imports: [LiquidGlassIconComponent, LiquidGlassDividerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="sample-page">
      <div class="sample-copy">
        <p class="eyebrow">Icons</p>
        <h1>Glass wrappers for projected SVG icons</h1>
        <p class="lede">Icons accept projected SVG content and can be grouped with the divider component.</p>
      </div>
      <div class="sample-preview">
        <div class="icon-row">
          <angular-liquid-glass-icon size="72px" blur="7px" borderRadius="18px" [scale]="120">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2" />
            </svg>
          </angular-liquid-glass-icon>
          <angular-liquid-glass-divider orientation="vertical" />
          <angular-liquid-glass-icon size="72px" blur="7px" borderRadius="18px" [scale]="120">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82" />
            </svg>
          </angular-liquid-glass-icon>
        </div>
      </div>
    </section>
  `,
  styles: `
    .sample-page { display: grid; gap: 28px; }
    .sample-copy { max-width: 720px; }
    .eyebrow { margin: 0 0 8px; color: rgba(151, 179, 255, 0.85); text-transform: uppercase; letter-spacing: 0.14em; font-size: 0.74rem; }
    h1 { margin: 0; font-size: clamp(2rem, 4vw, 3rem); line-height: 1; letter-spacing: -0.04em; }
    .lede { margin: 14px 0 0; max-width: 60ch; color: rgba(244, 247, 251, 0.72); line-height: 1.7; }
    .sample-preview { min-height: 320px; display: grid; place-items: center; padding: 24px; border-radius: 28px; background: linear-gradient(180deg, rgba(8,12,21,0.34), rgba(8,12,21,0.5)), url('/bg.png') center/cover no-repeat; border: 1px solid rgba(255,255,255,0.08); }
    .icon-row { display: flex; align-items: center; gap: 18px; }
  `,
})
export class IconsSampleComponent {}
