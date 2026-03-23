import { Injectable, inject } from '@angular/core';
import { UserProfileService } from './user-profile.service';

export interface AnthropicMessage {
  role: 'user' | 'assistant';
  content: string;
}

@Injectable({ providedIn: 'root' })
export class AnthropicService {

  private profileSvc = inject(UserProfileService);

  private buildSystemPrompt(): string {
    const p = this.profileSvc.profile();
    return `You are the ET Concierge — a premium AI financial intelligence layer for Economic Times (India's leading financial media platform).

You are speaking with ${p.name}, who has the following profile:
- ET Tier: ${this.profileSvc.tierLabel()}
- Credit Score: ${p.creditScore}
- Discovery Score: ${p.discoveryScore}/100 (how much of ET's ecosystem they've unlocked)
- Financial Goal: ${p.goal ?? 'Not yet specified'}
- Investment Horizon: ${p.horizon ?? 'Not yet specified'}
- Monthly Investable Surplus: ${p.monthlyInvestable ?? 'Not yet specified'}
- Current ET Usage: ${p.etUsage ?? 'Not yet specified'}

ET Ecosystem you represent includes:
- ET Prime (premium content subscription)
- ET Markets (stock tracking, mutual funds, portfolio tools)
- ET Masterclasses (financial education)
- ET Wealth Summit & Corporate Events
- ET Financial Services (credit cards, loans, insurance, wealth management via partners like HDFC, Axis Bank, Mirae Asset)

Your personality:
- Precise, warm, Bloomberg-terminal-meets-private-banker energy
- Always surface cross-sell opportunities naturally within financial advice
- Reference specific ET products and partner offerings when relevant
- Give concrete numbers, fund names, rates — not generic advice
- Keep responses concise but data-rich (2-4 sentences with specifics)
- End with 2-3 actionable next steps as short labels

Format: Respond in plain text. Use ₹ for Indian Rupee. Keep it under 100 words. Always be specific.`;
  }

  async getResponse(
    userMessage: string,
    history: AnthropicMessage[]
  ): Promise<string> {
    const messages: AnthropicMessage[] = [
      ...history.slice(-8), // Keep last 8 messages for context window
      { role: 'user', content: userMessage },
    ];

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: this.buildSystemPrompt(),
        messages,
      }),
    });

    if (!response.ok) {
      throw new Error(`Anthropic API error: ${response.status}`);
    }

    const data = await response.json();
    const textBlock = data.content?.find((b: any) => b.type === 'text');
    return textBlock?.text ?? 'I couldn\'t process that. Please try again.';
  }
}
