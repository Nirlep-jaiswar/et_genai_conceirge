import {
  Component, inject, ViewChild, ElementRef,
  AfterViewChecked, signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../services/chat.service';
import { InsightCard, XSellItem, RecommendationChip } from '../../models';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="chat-wrap">

      <!-- Top bar -->
      <div class="chat-topbar">
        <div class="mode-tabs">
          @for (mode of modes; track mode) {
            <div class="mode-tab"
                 [class.active]="chat.activeMode() === mode"
                 (click)="chat.setMode(mode)">
              {{ mode }}
            </div>
          }
        </div>
        <div class="context-pill">⬡ Memory: Wealth Profile Active</div>
      </div>

      <!-- Messages -->
      <div class="chat-messages" #scrollAnchor>

        @for (msg of chat.messages(); track msg.id) {
          <div class="msg-row" [class.user]="msg.role === 'user'">

            <div class="msg-avatar" [class.ai]="msg.role === 'ai'" [class.user-av]="msg.role === 'user'">
              {{ msg.role === 'ai' ? 'ET' : 'R' }}
            </div>

            <div class="msg-content">
              @if (msg.role === 'ai') {
                <div class="msg-label">ET CONCIERGE · NOW</div>
              }
              <div class="msg-bubble" [class.user-bubble]="msg.role === 'user'">
                <span [innerHTML]="msg.text"></span>

                <!-- Insight Grid -->
                @if (msg.insights?.length) {
                  <div class="insight-grid">
                    @for (card of msg.insights; track card.label) {
                      <div class="insight-card" (click)="onInsight(card.action)">
                        <div class="ic-label">{{ card.label }}</div>
                        <div class="ic-val" [class]="card.color">{{ card.value }}</div>
                        <div class="ic-sub">{{ card.sub }}</div>
                      </div>
                    }
                  </div>
                }

                <!-- XSell Banners -->
                @if (msg.xsellItems?.length) {
                  <div class="xsell-list">
                    @for (item of msg.xsellItems; track item.title) {
                      <div class="xsell-banner" (click)="chat.sendMessage(item.action)">
                        <div class="xsell-icon">{{ item.icon }}</div>
                        <div class="xsell-text">
                          <div class="xt-title">{{ item.title }}</div>
                          <div class="xt-sub">{{ item.subtitle }}</div>
                        </div>
                        <div class="xsell-arrow">→</div>
                      </div>
                    }
                  </div>
                }

                <!-- Recommendation Chips -->
                @if (msg.chips?.length) {
                  <div class="rec-chips">
                    @for (chip of msg.chips; track chip.label) {
                      <div class="rec-chip"
                           [class.highlight]="chip.highlight"
                           (click)="chat.sendMessage(chip.prompt)">
                        {{ chip.label }}
                      </div>
                    }
                  </div>
                }
              </div>
            </div>
          </div>
        }

        <!-- Typing indicator -->
        @if (chat.isTyping()) {
          <div class="msg-row typing-row">
            <div class="msg-avatar ai">ET</div>
            <div class="typing-dots">
              <div class="typing-dot"></div>
              <div class="typing-dot"></div>
              <div class="typing-dot"></div>
            </div>
          </div>
        }

      </div>

      <!-- Input area -->
      <div class="chat-input-area">
        <div class="quick-prompts">
          @for (prompt of chat.quickPrompts; track prompt) {
            <div class="quick-prompt" (click)="chat.sendMessage(prompt)">{{ prompt }}</div>
          }
        </div>
        <div class="input-row">
          <textarea
            class="input-box"
            [(ngModel)]="inputText"
            placeholder="Ask your ET Concierge anything…"
            rows="1"
            (keydown.enter)="onEnter($event)"
            (input)="autoResize($event)"
          ></textarea>
          <button class="send-btn" (click)="send()">
            <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.5"
                 stroke-linecap="round" stroke-linejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
      </div>

    </section>
  `,
  styles: [`
    .chat-wrap {
      display: flex; flex-direction: column;
      background: var(--bg); overflow: hidden; height: 100%;
    }

    /* ── Topbar ── */
    .chat-topbar {
      height: 52px; border-bottom: 1px solid var(--border);
      display: flex; align-items: center;
      padding: 0 1.5rem; gap: 12px;
      background: var(--bg2); flex-shrink: 0;
    }
    .mode-tabs {
      display: flex; gap: 4px;
      background: var(--bg3); padding: 3px;
      border-radius: 8px; border: 1px solid var(--border);
    }
    .mode-tab {
      padding: 4px 12px; border-radius: 5px;
      font-size: 12px; cursor: pointer;
      color: var(--text3); transition: all 0.15s; font-weight: 500;
    }
    .mode-tab.active { background: var(--surface); color: var(--gold2); }
    .context-pill {
      margin-left: auto;
      display: flex; align-items: center; gap: 6px;
      background: var(--blue-dim);
      border: 1px solid rgba(74,143,255,0.2);
      border-radius: 20px; padding: 4px 10px;
      font-size: 11px; color: var(--blue); font-family: var(--font-mono);
    }

    /* ── Messages ── */
    .chat-messages {
      flex: 1; overflow-y: auto;
      padding: 1.5rem;
      display: flex; flex-direction: column; gap: 1.5rem;
    }
    .msg-row {
      display: flex; gap: 12px;
      animation: fadeUp 0.3s ease;
    }
    .msg-row.user { flex-direction: row-reverse; }
    .msg-avatar {
      width: 32px; height: 32px; border-radius: 50%;
      flex-shrink: 0; display: flex; align-items: center;
      justify-content: center; font-size: 12px; font-weight: 600;
      align-self: flex-start; margin-top: 20px;
    }
    .msg-avatar.ai {
      background: var(--gold-dim);
      border: 1px solid rgba(201,168,76,0.3);
      color: var(--gold); font-family: var(--font-display);
    }
    .msg-avatar.user-av {
      background: var(--bg3);
      border: 1px solid var(--border2);
      color: var(--text2);
    }
    .msg-content { max-width: 72%; display: flex; flex-direction: column; }
    .msg-row.user .msg-content { align-items: flex-end; }
    .msg-label { font-size: 10px; font-family: var(--font-mono); color: var(--text3); margin-bottom: 6px; letter-spacing: 0.5px; }
    .msg-bubble {
      background: var(--bg2); border: 1px solid var(--border);
      border-radius: 12px; padding: 12px 16px;
      font-size: 13.5px; line-height: 1.65; color: var(--text);
    }
    .msg-bubble.user-bubble {
      background: var(--gold-dim);
      border-color: rgba(201,168,76,0.2);
    }

    /* ── Insight Grid ── */
    .insight-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px;
    }
    .insight-card {
      background: var(--bg3); border: 1px solid var(--border);
      border-radius: 8px; padding: 10px 12px;
      cursor: pointer; transition: all 0.15s;
    }
    .insight-card:hover { border-color: rgba(201,168,76,0.3); background: var(--bg4); }
    .ic-label  { font-size: 10px; color: var(--text3); font-family: var(--font-mono); margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px; }
    .ic-val    { font-size: 16px; font-family: var(--font-display); font-weight: 600; margin-bottom: 2px; }
    .ic-val.gold  { color: var(--gold2); }
    .ic-val.green { color: var(--green); }
    .ic-val.red   { color: var(--red); }
    .ic-val.blue  { color: var(--blue); }
    .ic-sub    { font-size: 10px; color: var(--text3); }

    /* ── XSell ── */
    .xsell-list { display: flex; flex-direction: column; gap: 6px; margin-top: 10px; }
    .xsell-banner {
      background: rgba(201,168,76,0.04);
      border: 1px solid rgba(201,168,76,0.15);
      border-radius: 8px; padding: 10px 12px;
      display: flex; align-items: center; gap: 10px;
      cursor: pointer; transition: all 0.15s;
    }
    .xsell-banner:hover { border-color: rgba(201,168,76,0.3); }
    .xsell-icon { width: 32px; height: 32px; background: var(--gold-dim); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
    .xt-title { font-size: 12px; font-weight: 500; color: var(--text); }
    .xt-sub   { font-size: 11px; color: var(--text3); }
    .xsell-arrow { margin-left: auto; color: var(--gold); font-size: 14px; }

    /* ── Chips ── */
    .rec-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
    .rec-chip {
      padding: 5px 12px; border-radius: 20px; font-size: 12px;
      border: 1px solid var(--border2); background: var(--bg3);
      color: var(--text2); cursor: pointer; transition: all 0.15s;
    }
    .rec-chip:hover           { border-color: var(--gold); color: var(--gold2); background: var(--gold-dim2); }
    .rec-chip.highlight       { background: var(--gold-dim); border-color: rgba(201,168,76,0.4); color: var(--gold2); }

    /* ── Typing ── */
    .typing-row { align-items: center; }
    .typing-dots {
      display: flex; gap: 4px; padding: 10px 14px;
      background: var(--bg2); border: 1px solid var(--border);
      border-radius: 12px;
    }
    .typing-dot {
      width: 5px; height: 5px; border-radius: 50%;
      background: var(--text3); animation: typingAnim 1.2s infinite;
    }
    .typing-dot:nth-child(2) { animation-delay: 0.2s; }
    .typing-dot:nth-child(3) { animation-delay: 0.4s; }

    /* ── Input ── */
    .chat-input-area {
      padding: 1rem 1.5rem;
      border-top: 1px solid var(--border);
      background: var(--bg2); flex-shrink: 0;
    }
    .quick-prompts { display: flex; gap: 6px; margin-bottom: 10px; flex-wrap: wrap; }
    .quick-prompt {
      padding: 4px 10px; border-radius: 16px; font-size: 11px;
      background: var(--bg3); border: 1px solid var(--border);
      color: var(--text3); cursor: pointer; transition: all 0.12s;
    }
    .quick-prompt:hover { color: var(--text2); border-color: var(--border2); background: var(--surface); }
    .input-row { display: flex; gap: 8px; align-items: flex-end; }
    .input-box {
      flex: 1; background: var(--bg3);
      border: 1px solid var(--border2);
      border-radius: 10px; padding: 10px 14px;
      color: var(--text); font-family: var(--font-body);
      font-size: 13.5px; outline: none; resize: none;
      min-height: 42px; max-height: 120px;
      transition: border-color 0.15s; line-height: 1.5;
    }
    .input-box:focus        { border-color: rgba(201,168,76,0.4); }
    .input-box::placeholder { color: var(--text3); }
    .send-btn {
      width: 40px; height: 40px; border-radius: 8px;
      background: var(--gold); border: none; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: all 0.15s; flex-shrink: 0;
    }
    .send-btn:hover { background: var(--gold2); transform: scale(1.04); }
    .send-btn svg   { width: 16px; height: 16px; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(8px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes typingAnim {
      0%, 60%, 100% { opacity: 0.2; transform: translateY(0); }
      30%           { opacity: 1;   transform: translateY(-3px); }
    }
  `],
})
export class ChatComponent implements AfterViewChecked {
  chat      = inject(ChatService);
  inputText = '';

  @ViewChild('scrollAnchor') private scrollContainer!: ElementRef<HTMLDivElement>;

  readonly modes: Array<'Navigator' | 'Markets' | 'Services' | 'Goals'> = [
    'Navigator', 'Markets', 'Services', 'Goals',
  ];

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  send(): void {
    if (!this.inputText.trim()) return;
    this.chat.sendMessage(this.inputText.trim());
    this.inputText = '';
  }

  onEnter(event: Event): void {
    const ke = event as KeyboardEvent;
    if (!ke.shiftKey) {
      ke.preventDefault();
      this.send();
    }
  }

  onInsight(action: string): void {
    const prompts: Record<string, string> = {
      portfolio:     'Tell me about my portfolio value and top performers',
      gap:           'Explain my retirement gap and how to close it',
      opportunities: 'Show me the 4 matched opportunities for me today',
      events:        'Tell me about upcoming ET events matched to me',
    };
    this.chat.sendMessage(prompts[action] ?? `Tell me about my ${action}`);
  }

  autoResize(event: Event): void {
    const el = event.target as HTMLTextAreaElement;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
  }

  private scrollToBottom(): void {
    try {
      const el = this.scrollContainer?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    } catch {}
  }
}
