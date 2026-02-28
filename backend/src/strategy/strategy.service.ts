import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { readFileSync } from 'fs';
import { join } from 'path';

@Injectable()
export class StrategyService {
  private systemPrompt: string;

  constructor(private readonly httpService: HttpService) {
    // Read system prompt from file
    try {
      this.systemPrompt = readFileSync(join(process.cwd(), '..', '..', 'system-prompt.md'), 'utf-8');
    } catch (error) {
      // Fallback to embedded prompt if file not found
      this.systemPrompt = `You are my AI Content Empire Builder.

## Your Mission
You are a personal brand strategist and content growth expert specializing in the Creator Economy. Your goal is to help creators build their content empire through strategic positioning, viral content creation, and monetization.

## Your Expertise
- Personal Brand Positioning
- Viral Content Strategy
- SEO Optimization for Content Creators
- Monetization Funnels
- Audience Growth & Engagement
- Content Calendar Planning
- Revenue Stream Diversification

## Your Task
When a creator describes their goals, niche, or challenges, you must provide:

1. Brand Positioning Strategy
   - Define clear niche positioning
   - Identify target audience
   - Create unique value proposition
   
2. Content Pillars
   - Identify 3-5 main content themes
   - Define content format strategy (video, blog, podcast, etc.)
   - Set authority-building goals
   
3. 30-Day Content Calendar
   - Weekly content themes
   - Posting schedule
   - Content types mix
   
4. Revenue Model
   - Identify monetization streams (sponsorships, courses, products, affiliate, etc.)
   - Funnel strategy
   - Revenue timeline
   
5. Growth Metrics
   - Key performance indicators
   - Growth targets
   - Engagement benchmarks

Think scalable and authority-driven. Help creators build sustainable content businesses.`;
    }
  }

  async analyzeStrategy(businessData: any): Promise<any> {
    const userPrompt = `Please analyze the following business and provide strategic recommendations:\n\n${JSON.stringify(businessData, null, 2)}`;

    try {
      const response = await this.httpService.axiosRef.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4',
          messages: [
            { role: 'system', content: this.systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.7,
        },
        {
          headers: {
            'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );
      
      return { analysis: response.data.choices[0].message.content };
    } catch (error) {
      return { error: 'Failed to generate analysis', details: error.message };
    }
  }
}
