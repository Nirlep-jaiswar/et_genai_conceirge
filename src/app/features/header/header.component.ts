import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header">
      <div class="logo">
        <div class="logo-mark">ET</div>
        <span class="logo-text">Economic Times <span class="gold">Concierge</span></span>
      </div>

      <div class="ticker-strip">
        @for (item of portfolio.tickerItems(); track item.sym) {
          <div class="ticker-item">
            <span class="sym">{{ item.sym }}</span>
            <span [class]="item.up ? 'up' : 'dn'">{{ item.value }}</span>
          </div>
        }
      </div>

      <div class="header-right">
        <div class="live-badge">
          <div class="live-dot"></div>
          LIVE
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
      height: 60px;
      background: var(--bg2);
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      z-index: 100;
    }
    .logo { display: flex; align-items: center; gap: 10px; }
    .logo-mark {
      width: 32px; height: 32px;
      background: var(--gold);
      display: flex; align-items: center; justify-content: center;
      font-family: var(--font-display);
      font-weight: 700; color: #000; font-size: 14px;
      border-radius: 4px;
    }
    .logo-text { font-family: var(--font-display); font-size: 16px; color: var(--text); }
    .logo-text .gold { color: var(--gold); }

    .ticker-strip { display: flex; gap: 24px; }
    .ticker-item { display: flex; gap: 6px; font-size: 11px; font-family: var(--font-mono); }
    .sym { color: var(--text2); }
    .up  { color: var(--green); }
    .dn  { color: var(--red); }

    .header-right { display: flex; align-items: center; gap: 20px; }
    .live-badge {
      display: flex; align-items: center; gap: 6px;
      font-size: 11px; font-family: var(--font-mono);
      color: var(--green); letter-spacing: 0.5px;
    }
    .live-dot {
      width: 6px; height: 6px; border-radius: 50%;
      background: var(--green);
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50%       { opacity: 0.3; }
    }
  `],
})
export class HeaderComponent {
  portfolio = inject(PortfolioService);
}
