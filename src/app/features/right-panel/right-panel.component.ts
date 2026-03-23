import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-right-panel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside class="right-panel">

      <!-- Net Worth -->
      <div class="panel-section">
        <div class="panel-title">Net Worth Overview</div>
        <div class="wealth-card">
          <div class="wealth-header">
            <div>
              <div class="wealth-total">{{ portfolio.formatCurrency(portfolio.portfolio().totalNetWorth) }}</div>
              <div class="wealth-sub">+{{ portfolio.formatCurrency(portfolio.portfolio().monthlyChange) }} this month</div>
            </div>
            <div class="wealth-change">+{{ portfolio.portfolio().monthlyChangePct }}% MoM</div>
          </div>
          <div class="asset-rows">
            @for (alloc of portfolio.portfolio().allocations; track alloc.name) {
              <div class="asset-row">
                <span class="asset-name">{{ alloc.name }}</span>
                <div class="asset-bar-bg">
                  <div class="asset-bar-fill" [style.width.%]="alloc.percentage" [style.background]="alloc.color"></div>
                </div>
                <span class="asset-pct">{{ alloc.percentage }}%</span>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Today's Opportunities -->
      <div class="panel-section">
        <div class="panel-title">Today's Opportunities for You</div>
        @for (opp of portfolio.opportunities(); track opp.id) {
          <div class="opp-card" (click)="chat.sendMessage(opp.prompt)">
            <div class="opp-header">
              <span class="opp-name">{{ opp.name }}</span>
              <span class="opp-tag" [class]="opp.tag">{{ opp.tag.toUpperCase() }}</span>
            </div>
            <div class="opp-desc">{{ opp.description }}</div>
          </div>
        }
      </div>

      <!-- Journey Tracker -->
      <div class="panel-section">
        <div class="panel-title">Your ET Journey</div>
        <div class="journey-steps">
          @for (step of portfolio.journeySteps(); track step.number) {
            <div class="j-step">
              <div class="j-dot" [class]="step.status">
                @if (step.status === 'done') { ✓ }
                @else if (step.status === 'active') { → }
                @else { {{ step.number }} }
              </div>
              <span class="j-text" [class]="step.status">{{ step.label }}</span>
            </div>
          }
        </div>
      </div>

      <!-- Services Hub -->
      <div class="panel-section">
        <div class="panel-title">ET Services Hub</div>
        <div class="services-grid">
          @for (svc of portfolio.serviceTiles(); track svc.name) {
            <div class="service-tile" (click)="chat.sendMessage(svc.prompt)">
              <div class="service-icon">{{ svc.icon }}</div>
              <div class="service-name">{{ svc.name }}</div>
              <div class="service-action">{{ svc.action }}</div>
            </div>
          }
        </div>
      </div>

    </aside>
  `,
  styles: [`
    .right-panel {
      background: var(--bg2);
      border-left: 1px solid var(--border);
      overflow-y: auto; height: 100%;
      display: flex; flex-direction: column;
    }
    .panel-section { padding: 1.25rem; border-bottom: 1px solid var(--border); }
    .panel-title {
      font-size: 10px; text-transform: uppercase;
      letter-spacing: 1.5px; color: var(--text3);
      font-family: var(--font-mono); margin-bottom: 12px;
    }

    /* ── Wealth ── */
    .wealth-card {
      background: var(--bg3); border-radius: 10px;
      padding: 14px; border: 1px solid var(--border);
    }
    .wealth-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
    .wealth-total  { font-family: var(--font-display); font-size: 24px; font-weight: 700; color: var(--text); }
    .wealth-sub    { font-size: 11px; color: var(--text3); margin-top: 2px; }
    .wealth-change { font-size: 11px; color: var(--green); font-family: var(--font-mono); }
    .asset-rows    { display: flex; flex-direction: column; gap: 9px; }
    .asset-row     { display: flex; align-items: center; gap: 10px; font-size: 12px; }
    .asset-name    { width: 90px; color: var(--text2); font-size: 11px; }
    .asset-bar-bg  { flex: 1; height: 4px; background: var(--bg4); border-radius: 2px; overflow: hidden; }
    .asset-bar-fill{ height: 100%; border-radius: 2px; transition: width 0.6s ease; }
    .asset-pct     { width: 36px; text-align: right; color: var(--text3); font-family: var(--font-mono); font-size: 11px; }

    /* ── Opportunities ── */
    .opp-card {
      background: var(--bg3); border: 1px solid var(--border);
      border-radius: 8px; padding: 10px 12px;
      margin-bottom: 8px; cursor: pointer; transition: all 0.15s;
    }
    .opp-card:last-child { margin-bottom: 0; }
    .opp-card:hover { border-color: rgba(201,168,76,0.3); }
    .opp-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
    .opp-name   { font-size: 12px; font-weight: 500; color: var(--text); }
    .opp-tag    { font-size: 10px; padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono); }
    .opp-tag.prime   { background: var(--gold-dim);  color: var(--gold); }
    .opp-tag.market  { background: var(--blue-dim);  color: var(--blue); }
    .opp-tag.service { background: var(--green-dim); color: var(--green); }
    .opp-desc   { font-size: 11px; color: var(--text3); line-height: 1.5; }

    /* ── Journey ── */
    .journey-steps { display: flex; flex-direction: column; gap: 8px; }
    .j-step  { display: flex; align-items: center; gap: 10px; font-size: 12px; }
    .j-dot {
      width: 20px; height: 20px; border-radius: 50%; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
      font-size: 10px; font-weight: 600;
    }
    .j-dot.done    { background: var(--green-dim); color: var(--green); border: 1px solid rgba(62,201,122,0.3); }
    .j-dot.active  { background: var(--gold-dim);  color: var(--gold);  border: 1px solid rgba(201,168,76,0.4); animation: pulse 2s infinite; }
    .j-dot.pending { background: var(--bg4); color: var(--text3); border: 1px solid var(--border); }
    .j-text        { color: var(--text2); }
    .j-text.done   { color: var(--text3); text-decoration: line-through; }
    .j-text.active { color: var(--text); font-weight: 500; }

    /* ── Services ── */
    .services-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    .service-tile {
      background: var(--bg3); border: 1px solid var(--border);
      border-radius: 8px; padding: 10px; cursor: pointer;
      transition: all 0.15s; text-align: center;
    }
    .service-tile:hover { border-color: var(--border2); background: var(--bg4); }
    .service-icon   { font-size: 20px; margin-bottom: 4px; }
    .service-name   { font-size: 11px; color: var(--text2); }
    .service-action { font-size: 10px; color: var(--gold); margin-top: 2px; font-family: var(--font-mono); }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50%       { opacity: 0.3; }
    }
  `],
})
export class RightPanelComponent {
  portfolio = inject(PortfolioService);
  chat      = inject(ChatService);
}
