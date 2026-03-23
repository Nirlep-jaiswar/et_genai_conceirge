import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserProfileService } from '../../services/user-profile.service';
import { PortfolioService } from '../../services/portfolio.service';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside class="sidebar">
      <!-- Profile Card -->
      <div class="profile-card">
        <div class="profile-avatar">{{ profile.profile().initials }}</div>
        <div class="profile-name">{{ profile.profile().name }}</div>
        <div class="profile-tier">● {{ profile.tierLabel() }}</div>
        <div class="profile-score">
          <div class="score-label">Discovery Score</div>
          <div class="score-row">
            <span class="score-num">{{ profile.profile().discoveryScore }}</span>
            <span class="score-max">/ 100</span>
          </div>
          <div class="score-bar">
            <div class="score-fill" [style.width.%]="profile.profile().discoveryScore"></div>
          </div>
        </div>
      </div>

      <!-- Concierge Nav -->
      <div class="nav-section">
        <div class="nav-label">Concierge</div>
        <div class="nav-item active">
          <span class="nav-icon">◈</span> AI Navigator
        </div>
        <div class="nav-item">
          <span class="nav-icon">◎</span> My Portfolio
          <span class="nav-badge">Live</span>
        </div>
        <div class="nav-item">
          <span class="nav-icon">◇</span> Goals Tracker
        </div>
      </div>

      <!-- ET Ecosystem Nav -->
      <div class="nav-section">
        <div class="nav-label">ET Ecosystem</div>
        <div class="nav-item">
          <span class="nav-icon">▣</span> ET Prime
          <span class="nav-badge">Active</span>
        </div>
        <div class="nav-item">
          <span class="nav-icon">◈</span> ET Markets
        </div>
        <div class="nav-item">
          <span class="nav-icon">◎</span> Masterclasses
          <span class="nav-badge">3 New</span>
        </div>
        <div class="nav-item">
          <span class="nav-icon">◇</span> Wealth Summit
        </div>
        <div class="nav-item">
          <span class="nav-icon">▣</span> Services Hub
        </div>
      </div>

      <!-- Discovery Widget -->
      <div class="discovery-widget">
        <div class="discovery-title">ET Ecosystem Coverage</div>
        <div class="discovery-items">
          @for (item of portfolio.ecosystemCoverage(); track item.name) {
            <div class="discovery-row">
              <span class="name">{{ item.name }}</span>
              @if (item.status === 'active') {
                <span class="pct done">✓ Active</span>
              } @else if (item.status === 'partial') {
                <span class="pct partial">{{ item.value }}</span>
              } @else {
                <span class="pct locked" (click)="chat.sendMessage('Tell me about ' + item.name)">Unlock →</span>
              }
            </div>
          }
        </div>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      background: var(--bg2);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      padding: 1.5rem 0;
      height: 100%;
    }

    /* ── Profile ── */
    .profile-card {
      padding: 0 1.25rem 1.5rem;
      border-bottom: 1px solid var(--border);
      margin-bottom: 1.5rem;
    }
    .profile-avatar {
      width: 48px; height: 48px; border-radius: 50%;
      background: rgba(201,168,76,0.15);
      border: 1.5px solid var(--gold);
      display: flex; align-items: center; justify-content: center;
      font-family: var(--font-display);
      font-size: 16px; color: var(--gold); font-weight: 600;
      margin-bottom: 10px;
    }
    .profile-name  { font-size: 14px; font-weight: 600; color: var(--text); margin-bottom: 2px; }
    .profile-tier  { font-size: 11px; color: var(--gold); font-family: var(--font-mono); letter-spacing: 0.5px; }

    .profile-score {
      margin-top: 12px;
      background: var(--bg3);
      border-radius: 8px;
      padding: 10px 12px;
      border: 1px solid var(--border);
    }
    .score-label {
      font-size: 10px; color: var(--text3);
      text-transform: uppercase; letter-spacing: 1px;
      margin-bottom: 4px; font-family: var(--font-mono);
    }
    .score-row { display: flex; align-items: baseline; justify-content: space-between; }
    .score-num  { font-size: 22px; font-family: var(--font-display); color: var(--gold); font-weight: 600; }
    .score-max  { font-size: 12px; color: var(--text3); }
    .score-bar  { margin-top: 8px; height: 3px; background: var(--bg4); border-radius: 2px; overflow: hidden; }
    .score-fill { height: 100%; background: var(--gold); border-radius: 2px; transition: width 0.6s ease; }

    /* ── Nav ── */
    .nav-section { padding: 0 1.25rem; margin-bottom: 1rem; }
    .nav-label {
      font-size: 10px; text-transform: uppercase; letter-spacing: 1.5px;
      color: var(--text3); font-family: var(--font-mono);
      margin-bottom: 6px; padding: 0 4px;
    }
    .nav-item {
      display: flex; align-items: center; gap: 10px;
      padding: 8px 10px; border-radius: 6px; cursor: pointer;
      font-size: 13px; color: var(--text2);
      transition: all 0.15s; margin-bottom: 1px;
      border: 1px solid transparent;
    }
    .nav-item:hover    { background: var(--bg3); color: var(--text); }
    .nav-item.active   { background: var(--gold-dim); color: var(--gold2); border-color: rgba(201,168,76,0.2); }
    .nav-icon          { width: 16px; height: 16px; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0; }
    .nav-badge         { margin-left: auto; font-size: 10px; background: var(--gold-dim); color: var(--gold); padding: 2px 6px; border-radius: 10px; font-family: var(--font-mono); }

    /* ── Discovery ── */
    .discovery-widget {
      margin: auto 1.25rem 0;
      background: var(--bg3);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 12px;
    }
    .discovery-title { font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: var(--text3); font-family: var(--font-mono); margin-bottom: 8px; }
    .discovery-items { display: flex; flex-direction: column; gap: 5px; }
    .discovery-row   { display: flex; align-items: center; justify-content: space-between; font-size: 11px; }
    .discovery-row .name { color: var(--text2); }
    .pct.done    { color: var(--green); }
    .pct.partial { color: var(--gold); }
    .pct.locked  { color: var(--text3); cursor: pointer; transition: color 0.15s; }
    .pct.locked:hover { color: var(--gold2); }
  `],
})
export class SidebarComponent {
  profile   = inject(UserProfileService);
  portfolio = inject(PortfolioService);
  chat      = inject(ChatService);
}
