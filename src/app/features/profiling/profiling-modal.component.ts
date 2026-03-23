import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserProfileService } from '../../services/user-profile.service';

@Component({
  selector: 'app-profiling-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (profile.showProfilingModal()) {
      <div class="modal-overlay">
        <div class="modal" role="dialog" aria-modal="true">

          <div class="modal-title">Welcome to ET Concierge</div>
          <div class="modal-sub">
            3-minute profile — so I can unlock your personalized financial intelligence layer
          </div>

          <!-- Step progress -->
          <div class="profiling-steps">
            @for (q of profile.profilingQuestions; track $index; let i = $index) {
              <div class="p-step"
                   [class.done]="i < profile.profilingStep()"
                   [class.active]="i === profile.profilingStep()">
              </div>
            }
          </div>

          <!-- Question -->
          @if (profile.currentQuestion(); as q) {
            <div class="profile-q">{{ q.question }}</div>
            <div class="profile-opts">
              @for (opt of q.options; track opt) {
                <div class="profile-opt"
                     [class.selected]="profile.selectedOption() === opt"
                     (click)="profile.selectOption(opt)">
                  {{ opt }}
                </div>
              }
            </div>
          }

          <div class="modal-footer">
            <button class="btn-ghost" (click)="profile.skipProfile()">Skip for now</button>
            <button class="btn-primary"
                    [disabled]="!profile.selectedOption()"
                    (click)="profile.nextQuestion()">
              {{ profile.isLastQuestion() ? 'Finish →' : 'Continue →' }}
            </button>
          </div>

        </div>
      </div>
    }
  `,
  styles: [`
    .modal-overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.72);
      z-index: 200;
      display: flex; align-items: center; justify-content: center;
      backdrop-filter: blur(2px);
      animation: fadeIn 0.2s ease;
    }
    .modal {
      background: var(--bg2);
      border: 1px solid var(--border2);
      border-radius: 14px;
      padding: 2rem;
      width: 460px; max-width: 90vw;
      animation: fadeUp 0.25s ease;
    }
    .modal-title {
      font-family: var(--font-display);
      font-size: 22px; color: var(--gold2);
      margin-bottom: 6px;
    }
    .modal-sub {
      font-size: 13px; color: var(--text3);
      margin-bottom: 1.5rem; line-height: 1.6;
    }

    /* Step dots */
    .profiling-steps { display: flex; gap: 4px; margin-bottom: 1.5rem; }
    .p-step { flex: 1; height: 3px; border-radius: 2px; background: var(--bg4); transition: background 0.3s; }
    .p-step.done   { background: var(--gold); }
    .p-step.active { background: var(--gold2); animation: shimmer 1.5s infinite; }

    /* Question */
    .profile-q {
      font-size: 15px; color: var(--text);
      margin-bottom: 1rem; font-weight: 500; line-height: 1.5;
    }
    .profile-opts { display: flex; flex-direction: column; gap: 8px; }
    .profile-opt {
      padding: 10px 14px;
      border: 1px solid var(--border);
      border-radius: 8px; cursor: pointer;
      font-size: 13px; color: var(--text2);
      transition: all 0.15s; background: var(--bg3);
      line-height: 1.45;
    }
    .profile-opt:hover,
    .profile-opt.selected {
      border-color: rgba(201,168,76,0.4);
      background: var(--gold-dim);
      color: var(--gold2);
    }

    /* Footer */
    .modal-footer {
      display: flex; justify-content: space-between;
      align-items: center; margin-top: 1.5rem;
    }
    .btn-primary {
      padding: 8px 20px;
      background: var(--gold); color: #000;
      border: none; border-radius: 7px;
      font-family: var(--font-body); font-size: 13px;
      font-weight: 600; cursor: pointer; transition: all 0.15s;
    }
    .btn-primary:hover:not(:disabled) { background: var(--gold2); }
    .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }
    .btn-ghost {
      padding: 8px 16px; background: transparent;
      color: var(--text3); border: 1px solid var(--border);
      border-radius: 7px; font-family: var(--font-body);
      font-size: 13px; cursor: pointer; transition: all 0.15s;
    }
    .btn-ghost:hover { color: var(--text2); border-color: var(--border2); }

    @keyframes fadeIn {
      from { opacity: 0; } to { opacity: 1; }
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes shimmer {
      0%, 100% { opacity: 1; } 50% { opacity: 0.5; }
    }
  `],
})
export class ProfilingModalComponent {
  profile = inject(UserProfileService);
}
