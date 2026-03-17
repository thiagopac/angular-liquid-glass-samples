import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LiquidGlassNavComponent, LiquidGlassNavItemComponent } from 'angular-liquid-glass';

@Component({
  standalone: true,
  selector: 'app-nav-sample',
  imports: [LiquidGlassNavComponent, LiquidGlassNavItemComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="sample-page">
      <div class="sample-copy">
        <p class="eyebrow">Nav</p>
        <h1>Bottom-style glass navigation</h1>
        <p class="lede">The nav component emits the active tab index and coordinates its item state internally.</p>
      </div>
      <div class="sample-preview">
        <div class="stack">
          <angular-liquid-glass-nav blur="7px" borderRadius="40px" [scale]="120">
            <angular-liquid-glass-nav-item label="Home">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10" />
              </svg>
            </angular-liquid-glass-nav-item>
            <angular-liquid-glass-nav-item label="Search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </angular-liquid-glass-nav-item>
            <angular-liquid-glass-nav-item label="Profile">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21a8 8 0 10-16 0" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </angular-liquid-glass-nav-item>
          </angular-liquid-glass-nav>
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
    .stack { width: min(100%, 560px); }
  `,
})
export class NavSampleComponent {}
