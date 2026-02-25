# AI Corporate Strategy Consultant

An AI-powered consulting assistant that provides McKinsey-level strategic advisory services.

## Overview

This AI consultant specializes in:
- SWOT Analysis
- Market Expansion
- Cost Optimization
- Competitive Strategy
- Business Model Analysis

## Tech Stack

- **Frontend:** React + TypeScript + Vite + TailwindCSS
- **Backend:** NestJS + TypeScript
- **AI:** OpenAI GPT-4 Integration

## Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- OpenAI API Key

### Using Docker Compose (Recommended)

1. Clone the repository
2. Copy `.env.example` to `.env` and add your OpenAI API key:
   
```
   OPENAI_API_KEY=your_openai_api_key_here
   
```
3. Run the application:
   
```
bash
   docker-compose up
   
```

4. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

### Manual Setup

#### Backend
```
bash
cd backend
npm install
npm run start:dev
```

#### Frontend
```
bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/strategy/analyze` | Generate strategic analysis |

### Request Body
```
json
{
  "businessName": "string",
  "industry": "string", 
  "description": "string",
  "challenges": ["string"]
}
```

## Output Structure

The AI consultant provides comprehensive strategic analysis:

1. **Strategic Overview** - Business model analysis, market position
2. **Cost Optimization Areas** - Operational inefficiencies, savings potential
3. **Growth Opportunities** - Market expansion, new revenue streams
4. **Competitive Risk** - Threats analysis, risk mitigation
5. **12-Month Action Plan** - Quarterly milestones and KPIs
