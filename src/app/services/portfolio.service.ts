import { Injectable, signal } from '@angular/core';
import { Portfolio, Opportunity, JourneyStep, ServiceTile, EcosystemCoverage } from '../models';

@Injectable({ providedIn: 'root' })
export class PortfolioService {

  readonly portfolio = signal<Portfolio>({
    totalNetWorth: 6240000,
    monthlyChange: 310000,
    monthlyChangePct: 5.2,
    allocations: [
      { name: 'Equity MFs',    percentage: 55, color: 'var(--gold)'  },
      { name: 'Direct Stocks', percentage: 18, color: 'var(--blue)'  },
      { name: 'FD / Debt',     percentage: 15, color: 'var(--green)' },
      { name: 'Gold / RE',     percentage: 12, color: 'var(--red)'   },
    ],
  });

  readonly opportunities = signal<Opportunity[]>([
    {
      id: 'opp-1',
      name: 'ET Wealth Summit — Mar 28',
      description: 'Speakers: Nilesh Shah, Prashant Jain. Matches your wealth-building goal.',
      tag: 'prime',
      prompt: 'Tell me about the ET Wealth Summit 2025',
    },
    {
      id: 'opp-2',
      name: 'HDFC Home Loan — 8.35% offer',
      description: 'Pre-negotiated ET rate. 0.3% lower than market. Triggered by your profile.',
      tag: 'service',
      prompt: 'Tell me about the HDFC Home Loan offer via ET',
    },
    {
      id: 'opp-3',
      name: 'Quant Mid Cap Fund — 28% 3Y CAGR',
      description: 'ET Markets Top Pick. Fills your mid-cap gap. Risk: moderately high.',
      tag: 'market',
      prompt: 'Quant Mid Cap Fund performance',
    },
  ]);

  readonly journeySteps = signal<JourneyStep[]>([
    { number: 1, label: 'Profile & Risk Assessment',    status: 'done'    },
    { number: 2, label: 'ET Prime Subscription',        status: 'done'    },
    { number: 3, label: 'Portfolio Sync & Analysis',    status: 'active'  },
    { number: 4, label: 'Connect Financial Services',   status: 'pending' },
    { number: 5, label: 'Attend ET Wealth Event',       status: 'pending' },
    { number: 6, label: 'Complete Masterclass Series',  status: 'pending' },
  ]);

  readonly serviceTiles = signal<ServiceTile[]>([
    { icon: '💳', name: 'Credit Cards', action: '4 matched', prompt: 'Best credit cards for my profile via ET' },
    { icon: '🏠', name: 'Home Loans',   action: 'Compare →', prompt: 'Home loan options via ET Partners' },
    { icon: '🛡️', name: 'Insurance',   action: 'Gap found', prompt: 'Term insurance recommendations for my profile' },
    { icon: '📈', name: 'Wealth Mgmt', action: 'Unlock',    prompt: 'Wealth management services via ET' },
  ]);

  readonly ecosystemCoverage = signal<EcosystemCoverage[]>([
    { name: 'ET Prime',            status: 'active'  },
    { name: 'ET Markets',          status: 'partial', value: '~40%' },
    { name: 'Masterclasses',       status: 'partial', value: '~20%' },
    { name: 'Financial Services',  status: 'locked'  },
    { name: 'Wealth Events',       status: 'locked'  },
  ]);

  readonly tickerItems = signal([
    { sym: 'SENSEX', value: '+0.82%', up: true  },
    { sym: 'NIFTY',  value: '+0.74%', up: true  },
    { sym: 'USDINR', value: '83.42',  up: false },
    { sym: 'GOLD',   value: '+0.3%',  up: true  },
    { sym: 'CRUDE',  value: '−1.2%',  up: false },
  ]);

  formatCurrency(value: number): string {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000)   return `₹${(value / 100000).toFixed(1)}L`;
    if (value >= 1000)     return `₹${(value / 1000).toFixed(0)}K`;
    return `₹${value}`;
  }
}
