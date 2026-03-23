import { Injectable, signal, inject } from '@angular/core';
import { ChatMessage, InsightCard, XSellItem, RecommendationChip } from '../models';

@Injectable({ providedIn: 'root' })
export class ChatService {

  readonly messages    = signal<ChatMessage[]>([]);
  readonly isTyping    = signal<boolean>(false);
  readonly activeMode  = signal<'Navigator' | 'Markets' | 'Services' | 'Goals'>('Navigator');

  readonly quickPrompts = [
    'Show my asset allocation',
    'Compare home loan rates',
    "What's new on ET Prime?",
    'Plan my tax saving for FY26',
    'Upcoming ET events for me',
  ];

  private msgCounter = 0;

  private mkId(): string {
    return `msg-${++this.msgCounter}-${Date.now()}`;
  }

  constructor() {
    this.loadInitialMessages();
  }

  private loadInitialMessages(): void {
    const greetingInsights: InsightCard[] = [
      { label: 'Portfolio Value', value: '₹34.2L', sub: '+2.4% this month',   color: 'gold',  action: 'portfolio' },
      { label: 'Goal Gap',        value: '₹8.6L',  sub: 'vs retirement target', color: 'red',   action: 'gap' },
      { label: 'New Opportunities', value: '4 found', sub: 'matched to you today', color: 'blue', action: 'opportunities' },
      { label: 'Upcoming Events', value: '2 for you', sub: 'ET Wealth Summit + 1', color: 'green', action: 'events' },
    ];

    const xsellItems: XSellItem[] = [
      {
        icon: '💳',
        title: 'Axis Bank Ace — 2% cashback, pre-approved',
        subtitle: 'via ET Financial Services · No hard inquiry',
        action: 'Show me the pre-approved credit card details',
      },
      {
        icon: '📊',
        title: 'Mirae Asset Large Cap — 16.2% CAGR',
        subtitle: 'ET Markets recommendation · Matches your profile',
        action: 'Tell me about Mirae Asset Large Cap fund',
      },
    ];

    const retirementChips: RecommendationChip[] = [
      { label: '↑ SIP by ₹5K/month',    highlight: true,  prompt: 'How do I increase my SIP by 5000 per month?' },
      { label: 'Add NPS (tax + returns)', highlight: false, prompt: 'Add NPS for tax and retirement benefits' },
      { label: 'Rebalance → mid-cap',    highlight: false, prompt: 'Rebalance my portfolio into mid-cap funds' },
      { label: 'ET Masterclass on this', highlight: false, prompt: 'Show me ET Masterclass on retirement planning' },
    ];

    this.messages.set([
      {
        id: this.mkId(),
        role: 'ai',
        timestamp: new Date(),
        text: 'Good morning, Rohan. Based on your profile — <strong class="text-gold">growth-focused, 7-year horizon, ₹12L annual investable surplus</strong> — here is your intelligence snapshot for today.',
        insights: greetingInsights,
      },
      {
        id: this.mkId(),
        role: 'ai',
        timestamp: new Date(),
        text: 'I noticed you have not explored ET\'s financial services yet. Given your credit score of <strong class="text-gold">786</strong> and current FD rate of 6.8%, you could be accessing significantly better rates. Want me to show you?',
        xsellItems,
      },
      {
        id: this.mkId(),
        role: 'user',
        timestamp: new Date(),
        text: 'What\'s the gap in my retirement plan and what do you suggest?',
      },
      {
        id: this.mkId(),
        role: 'ai',
        timestamp: new Date(),
        text: 'Your retirement target is <strong class="text-gold">₹3.2 Cr by age 55</strong>. At your current SIP rate of ₹25K/month with 12% projected returns, you\'ll reach <strong class="text-red">₹2.91 Cr — a gap of ₹29L.</strong><br><br>Three ways to close it, ranked by effort vs impact:',
        chips: retirementChips,
      },
    ]);
  }

  sendMessage(text: string): void {
    if (!text.trim()) return;

    this.messages.update(msgs => [
      ...msgs,
      { id: this.mkId(), role: 'user', timestamp: new Date(), text },
    ]);

    this.isTyping.set(true);
    const delay = 1000 + Math.random() * 700;

    setTimeout(() => {
      this.isTyping.set(false);
      const reply = this.generateReply(text);
      this.messages.update(msgs => [...msgs, reply]);
    }, delay);
  }

  private generateReply(input: string): ChatMessage {
    const t = input.toLowerCase();
    let text: string;
    let chips: RecommendationChip[] | undefined;
    let xsellItems: XSellItem[] | undefined;

    if (t.includes('portfolio') || t.includes('allocation')) {
      text = 'Your portfolio stands at <strong class="text-gold">₹34.2L</strong> across 12 instruments. Top performer: Mirae Asset Large Cap at +22.4% YoY. Drag: legacy LIC policy with 4.2% returns — I would suggest a review.';
      chips = [
        { label: 'Review LIC policy',      highlight: true,  prompt: 'How should I restructure my LIC policy?' },
        { label: 'Detailed breakdown',     highlight: false, prompt: 'Show me full portfolio breakdown' },
        { label: 'Compare to benchmarks',  highlight: false, prompt: 'How does my portfolio compare to NIFTY?' },
      ];
    } else if (t.includes('credit card') || t.includes('axis') || t.includes('pre-approved')) {
      text = 'Based on your profile (CIBIL 786, income ₹18LPA), Axis Bank Ace card is <strong class="text-gold">pre-approved</strong> for you via ET Financial Services. Key benefits: 2% cashback on all spends, ₹500 Amazon voucher on activation, no first-year fee. Zero hard inquiry. Want me to initiate the application flow?';
      chips = [
        { label: 'Yes, apply →',       highlight: true,  prompt: 'Apply for Axis Ace card' },
        { label: 'Compare others',     highlight: false, prompt: 'Compare all credit cards for my profile' },
        { label: 'Check eligibility',  highlight: false, prompt: 'What are the eligibility criteria?' },
      ];
    } else if (t.includes('loan') || t.includes('home')) {
      text = 'Your profile qualifies for an HDFC Home Loan at <strong class="text-gold">8.35%</strong> — 0.30% below market rate, pre-negotiated via ET. For a ₹60L loan over 20 years, that saves you approximately <strong class="text-green">₹2.8L in interest</strong>.';
      chips = [
        { label: 'Apply via ET',         highlight: true,  prompt: 'Apply for HDFC home loan via ET' },
        { label: 'Compare all lenders',  highlight: false, prompt: 'Compare all home loan rates' },
        { label: 'EMI calculator',       highlight: false, prompt: 'Calculate my EMI for 60L loan' },
      ];
    } else if (t.includes('tax') || t.includes('80c') || t.includes('fy')) {
      text = 'For FY26, you have <strong class="text-gold">₹88,500 remaining</strong> in 80C limit. Quick wins: ELSS fund (better returns than PPF), top up NPS for 80CCD(1B) benefit of ₹50,000 extra deduction, and review your HRA claim.';
      chips = [
        { label: 'Best ELSS funds',    highlight: true,  prompt: 'Recommend ELSS funds for tax saving' },
        { label: 'NPS benefits',       highlight: false, prompt: 'Tell me about NPS tax benefits' },
        { label: 'Full tax plan',      highlight: false, prompt: 'Create a complete FY26 tax plan for me' },
      ];
    } else if (t.includes('event') || t.includes('summit') || t.includes('masterclass')) {
      text = 'Two ET events matched to you: <strong class="text-gold">ET Wealth Summit</strong> on Mar 28 — keynotes by Nilesh Shah and Prashant Jain. And the <strong class="text-gold">ET Masterclass: Portfolio for the 30s</strong> — 2 seats remaining. Both align with your wealth-building goal.';
      chips = [
        { label: 'Register for Summit',      highlight: true,  prompt: 'Register me for ET Wealth Summit' },
        { label: 'Join Masterclass',         highlight: false, prompt: 'Enrol in ET Portfolio Masterclass' },
        { label: 'View all ET events',       highlight: false, prompt: 'Show all upcoming ET events' },
      ];
    } else if (t.includes('sip') || t.includes('retirement') || t.includes('gap')) {
      text = 'Increasing your SIP by ₹5,000/month closes <strong class="text-gold">60% of the ₹29L gap</strong> within your 7-year horizon. Best fund to add: Parag Parikh Flexi Cap — consistent 18% CAGR over 5 years.';
      chips = [
        { label: 'Start ₹5K SIP now',        highlight: true,  prompt: 'How to start SIP in Parag Parikh fund?' },
        { label: 'Explore NPS instead',      highlight: false, prompt: 'Compare NPS vs SIP for retirement' },
        { label: 'See full projection',      highlight: false, prompt: 'Show me retirement corpus projection' },
      ];
    } else if (t.includes('nps')) {
      text = 'NPS gives you a <strong class="text-gold">dual tax benefit</strong>: ₹1.5L under 80C + additional ₹50,000 under 80CCD(1B). At your income level, this could save ₹15,600 in tax annually. Lock-in until 60, but 60% is tax-free at maturity.';
      chips = [
        { label: 'Open NPS account',    highlight: true,  prompt: 'How to open NPS via ET?' },
        { label: 'NPS vs ELSS',         highlight: false, prompt: 'Compare NPS and ELSS for retirement' },
      ];
    } else if (t.includes('mirae') || t.includes('fund')) {
      text = '<strong class="text-gold">Mirae Asset Large Cap</strong> has delivered 16.2% CAGR over 5 years. Expense ratio: 0.54%. AUM: ₹38,000 Cr. This is an ET Markets top pick that fits your growth profile — low overlap with your existing holdings.';
      chips = [
        { label: 'Invest now →',        highlight: true,  prompt: 'Invest in Mirae Asset Large Cap' },
        { label: 'Compare similar',     highlight: false, prompt: 'Compare top large cap funds' },
        { label: 'Add to watchlist',    highlight: false, prompt: 'Add Mirae Asset to my watchlist' },
      ];
    } else {
      text = 'Based on your profile and current market context, let me pull the most relevant insights from across the ET ecosystem.';
      chips = [
        { label: 'My portfolio health',   highlight: false, prompt: 'Analyse my portfolio health' },
        { label: 'Top opportunities',     highlight: false, prompt: 'Show my top opportunities today' },
        { label: 'ET Prime highlights',   highlight: false, prompt: "What's new on ET Prime today?" },
      ];
    }

    return { id: this.mkId(), role: 'ai', timestamp: new Date(), text, chips, xsellItems };
  }

  setMode(mode: 'Navigator' | 'Markets' | 'Services' | 'Goals'): void {
    this.activeMode.set(mode);
  }
}
