import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LiquidGlassSpinnerComponent } from 'angular-liquid-glass';

@Component({
  standalone: true,
  selector: 'app-spinner-sample',
  imports: [LiquidGlassSpinnerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="sample-page">
      <div class="sample-copy">
        <p class="eyebrow">Spinner</p>
        <h1>Loading feedback with glass texture</h1>
        <p class="lede">The spinner exposes size, blur, ring color, scale, and speed for quick loading state customization.</p>
      </div>
      <div class="sample-preview">
        <div class="spinner-row">
          <angular-liquid-glass-spinner size="80px" blur="7px" [speed]="50" [scale]="120" />
          <angular-liquid-glass-spinner size="120px" blur="7px" ringColor="rgba(120,200,255,0.9)" [speed]="75" [scale]="120" />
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
    .spinner-row { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; justify-content: center; }
  `,
})
export class SpinnerSampleComponent {}
