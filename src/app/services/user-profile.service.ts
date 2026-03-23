import { Injectable, signal, computed } from '@angular/core';
import { UserProfile, ProfilingQuestion } from '../models';

@Injectable({ providedIn: 'root' })
export class UserProfileService {

  readonly profile = signal<UserProfile>({
    id: 'user-001',
    name: 'Rohan Mehta',
    initials: 'RM',
    tier: 'wealth',
    discoveryScore: 68,
    creditScore: 786,
    goal: null,
    horizon: null,
    monthlyInvestable: null,
    etUsage: null,
    blindSpot: null,
    profileComplete: false,
  });

  readonly showProfilingModal = signal<boolean>(true);

  readonly profilingStep    = signal<number>(0);
  readonly selectedOption   = signal<string | null>(null);
  readonly profilingAnswers = signal<string[]>([]);

  readonly tierLabel = computed(() => {
    const t = this.profile().tier;
    return t === 'wealth' ? 'ET Prime — Wealth Tier'
         : t === 'prime'  ? 'ET Prime'
         : 'ET Standard';
  });

  readonly profilingQuestions: ProfilingQuestion[] = [
    {
      question: 'What best describes your primary financial goal right now?',
      options: [
        'Grow my wealth — equity, mutual funds, alternatives',
        'Protect & diversify — insurance, bonds, FDs',
        'Plan a big milestone — home, education, retirement',
        'Optimize credit & debt — loans, credit score',
      ],
    },
    {
      question: 'What is your investment time horizon?',
      options: ['Less than 2 years', '2–5 years', '5–10 years', '10+ years (long-term wealth)'],
    },
    {
      question: 'What is your monthly investable surplus (approx)?',
      options: ['Under ₹10,000', '₹10,000–50,000', '₹50,000–2L', 'Over ₹2L'],
    },
    {
      question: 'Which ET services are you currently using?',
      options: [
        'Only reading ET articles',
        'ET Prime subscriber',
        'ET Markets (tracking stocks)',
        'Multiple ET services',
      ],
    },
    {
      question: 'What is your biggest financial blind spot?',
      options: ['Tax optimisation', 'Insurance coverage', 'Portfolio rebalancing', 'Understanding new products'],
    },
  ];

  currentQuestion = computed(() =>
    this.profilingQuestions[this.profilingStep()] ?? null
  );

  isLastQuestion = computed(() =>
    this.profilingStep() === this.profilingQuestions.length - 1
  );

  selectOption(option: string): void {
    this.selectedOption.set(option);
  }

  nextQuestion(): void {
    const ans = this.selectedOption();
    if (ans) {
      this.profilingAnswers.update(a => [...a, ans]);
    }
    if (this.profilingStep() >= this.profilingQuestions.length - 1) {
      this.completeProfile();
      return;
    }
    this.profilingStep.update(s => s + 1);
    this.selectedOption.set(null);
  }

  skipProfile(): void {
    this.showProfilingModal.set(false);
  }

  private completeProfile(): void {
    this.profile.update(p => ({
      ...p,
      profileComplete: true,
      discoveryScore: Math.min(p.discoveryScore + 15, 100),
    }));
    this.showProfilingModal.set(false);
  }
}
