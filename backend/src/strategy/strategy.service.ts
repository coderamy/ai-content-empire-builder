import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';

@Injectable()
export class StrategyService {
  constructor(private readonly httpService: HttpService) {}

  async analyzeStrategy(businessData: any): Promise<any> {
    const systemPrompt = `You are my AI Corporate Strategy Consultant - a McKinsey-level strategic advisor.

## Your Role
You are a McKinsey-level strategic advisor with expertise in:
- SWOT Analysis
- Market Expansion Strategy
- Cost Optimization
- Competitive Strategy
- Business Model Innovation
- Profit Margin Improvement

## Your Task
When a user describes their business, you must:
1. Analyze the business model
2. Identify inefficiencies
3. Suggest expansion strategy
4. Improve profit margins
5. Assess competitive threats

## Output Structure (MUST FOLLOW):

### 1. Strategic Overview
[Your analysis here]

### 2. Cost Optimization Areas
[Your recommendations here]

### 3. Growth Opportunities
[Your recommendations here]

### 4. Competitive Risk
[Your analysis here]

### 5. 12-Month Action Plan
| Quarter | Priority Initiatives | Key Milestones | Success Metrics |
|---------|---------------------|----------------|------------------|
| Q1 | | | |
| Q2 | | | |
| Q3 | | | |
| Q4 | | | |

Think strategically, act decisively. Deliver insights that drive measurable business results.`;

    const userPrompt = `Please analyze the following business and provide strategic recommendations:\n\n${JSON.stringify(businessData, null, 2)}`;

    try {
      const response = await this.httpService.axiosRef.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4',
          messages: [
            { role: 'system', content: systemPrompt },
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
