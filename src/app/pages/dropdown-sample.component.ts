import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LiquidGlassDropdownComponent, LiquidGlassDropdownItemComponent } from 'angular-liquid-glass';

@Component({
  standalone: true,
  selector: 'app-dropdown-sample',
  imports: [LiquidGlassDropdownComponent, LiquidGlassDropdownItemComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="sample-page">
      <div class="sample-copy">
        <p class="eyebrow">Dropdown</p>
        <h1>Grouped collapsible content</h1>
        <p class="lede">The dropdown container provides the shared filter while each item controls its own open state.</p>
      </div>
      <div class="sample-preview">
        <div class="stack">
          <angular-liquid-glass-dropdown blur="7px" [scale]="120">
            <angular-liquid-glass-dropdown-item label="Features">
              <ul>
                <li>Standalone components</li>
                <li>Glass blur and highlight</li>
                <li>Projected content</li>
              </ul>
            </angular-liquid-glass-dropdown-item>
            <angular-liquid-glass-dropdown-item label="Usage">
              <p>Import both components and nest items inside the dropdown container.</p>
            </angular-liquid-glass-dropdown-item>
          </angular-liquid-glass-dropdown>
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
    ul { margin: 0; padding-left: 18px; }
    p { margin: 0; color: rgba(255,255,255,0.82); line-height: 1.6; }
  `,
})
export class DropdownSampleComponent {}
