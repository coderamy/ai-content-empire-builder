import { useState } from 'react'

interface BusinessData {
  businessName: string
  industry: string
  description: string
  challenges: string[]
}

function App() {
  const [formData, setFormData] = useState<BusinessData>({
    businessName: '',
    industry: '',
    description: '',
    challenges: []
  })
  const [challengeInput, setChallengeInput] = useState('')
  const [analysis, setAnalysis] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await fetch('/api/strategy/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      const data = await response.json()
      setAnalysis(data.analysis || data.error)
    } catch (error) {
      setAnalysis('Error generating analysis')
    }
    setLoading(false)
  }

  const addChallenge = () => {
    if (challengeInput.trim()) {
      setFormData({ ...formData, challenges: [...formData.challenges, challengeInput] })
      setChallengeInput('')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-5xl font-bold text-center text-white mb-4">
          AI Corporate Strategy Consultant
        </h1>
        <p className="text-center text-gray-300 mb-12 text-xl">
          McKinsey-level strategic advisory powered by AI
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Business Information</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white mb-2">Business Name</label>
                <input
                  type="text"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:border-purple-400 focus:outline-none"
                  placeholder="Enter your business name"
                  required
                />
              </div>
              <div>
                <label className="block text-white mb-2">Industry</label>
                <input
                  type="text"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:border-purple-400 focus:outline-none"
                  placeholder="e.g., Technology, Healthcare, Finance"
                  required
                />
              </div>
              <div>
                <label className="block text-white mb-2">Business Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:border-purple-400 focus:outline-none h-32"
                  placeholder="Describe your business model, products/services, target customers..."
                  required
                />
              </div>
              <div>
                <label className="block text-white mb-2">Key Challenges</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={challengeInput}
                    onChange={(e) => setChallengeInput(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:border-purple-400 focus:outline-none"
                    placeholder="Add a challenge"
                  />
                  <button
                    type="button"
                    onClick={addChallenge}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.challenges.map((challenge, index) => (
                    <span key={index} className="px-3 py-1 bg-purple-500/30 text-white rounded-full">
                      {challenge}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Generate Strategic Analysis'}
              </button>
            </form>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Strategic Analysis</h2>
            {analysis ? (
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-gray-200 text-sm">{analysis}</pre>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-400">
                <p>Enter your business information to receive strategic recommendations</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
