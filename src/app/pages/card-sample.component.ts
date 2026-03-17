import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LiquidGlassCardComponent } from 'angular-liquid-glass';

@Component({
  standalone: true,
  selector: 'app-card-sample',
  imports: [LiquidGlassCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="sample-page">
      <div class="sample-copy">
        <p class="eyebrow">Card</p>
        <h1>Liquid glass content containers</h1>
        <p class="lede">Use cards as projected glass surfaces for text, actions, and small feature blocks.</p>
      </div>
      <div class="sample-preview">
        <angular-liquid-glass-card width="340px" height="240px" blur="7px" [scale]="120">
          <h2>Glass Card</h2>
          <p>A standalone Angular card with blur, saturation, and SVG distortion.</p>
        </angular-liquid-glass-card>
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
    h2 { margin: 0 0 12px; }
    p { margin: 0; color: rgba(255,255,255,0.82); line-height: 1.6; }
  `,
})
export class CardSampleComponent {}
