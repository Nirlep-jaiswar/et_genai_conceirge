// ─── USER & PROFILE ──────────────────────────────────────────────────────────

export type FinancialGoal =
  | 'grow-wealth'
  | 'protect-diversify'
  | 'plan-milestone'
  | 'optimize-credit';

export type RiskProfile = 'conservative' | 'moderate' | 'aggressive';

export interface UserProfile {
  id: string;
  name: string;
  initials: string;
  tier: 'standard' | 'prime' | 'wealth';
  discoveryScore: number;
  creditScore: number;
  goal: FinancialGoal | null;
  horizon: string | null;
  monthlyInvestable: string | null;
  etUsage: string | null;
  blindSpot: string | null;
  profileComplete: boolean;
}

// ─── CHAT ────────────────────────────────────────────────────────────────────

export type MessageRole = 'user' | 'ai';
export type MessageType  = 'text' | 'insight-grid' | 'xsell' | 'recommendation';

export interface InsightCard {
  label: string;
  value: string;
  sub: string;
  color: 'gold' | 'green' | 'red' | 'blue';
  action: string;
}

export interface XSellItem {
  icon: string;
  title: string;
  subtitle: string;
  action: string;
}

export interface RecommendationChip {
  label: string;
  highlight: boolean;
  prompt: string;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: Date;
  insights?: InsightCard[];
  xsellItems?: XSellItem[];
  chips?: RecommendationChip[];
  isTyping?: boolean;
}

// ─── PORTFOLIO ───────────────────────────────────────────────────────────────

export interface AssetAllocation {
  name: string;
  percentage: number;
  color: string;
}

export interface Portfolio {
  totalNetWorth: number;
  monthlyChange: number;
  monthlyChangePct: number;
  allocations: AssetAllocation[];
}

// ─── OPPORTUNITIES ───────────────────────────────────────────────────────────

export type OpportunityTag = 'prime' | 'market' | 'service';

export interface Opportunity {
  id: string;
  name: string;
  description: string;
  tag: OpportunityTag;
  prompt: string;
}

// ─── JOURNEY ─────────────────────────────────────────────────────────────────

export type JourneyStepStatus = 'done' | 'active' | 'pending';

export interface JourneyStep {
  number: number;
  label: string;
  status: JourneyStepStatus;
}

// ─── SERVICES ────────────────────────────────────────────────────────────────

export interface ServiceTile {
  icon: string;
  name: string;
  action: string;
  prompt: string;
}

// ─── NAV ─────────────────────────────────────────────────────────────────────

export interface NavItem {
  icon: string;
  label: string;
  badge?: string;
  active?: boolean;
}

export interface EcosystemCoverage {
  name: string;
  status: 'active' | 'partial' | 'locked';
  value?: string;
}

// ─── PROFILING ───────────────────────────────────────────────────────────────

export interface ProfilingQuestion {
  question: string;
  options: string[];
}
