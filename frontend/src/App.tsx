import { useState } from 'react'

interface CreatorData {
  niche: string
  targetAudience: string
  contentGoals: string[]
  currentChallenges: string[]
}

function App() {
  const [formData, setFormData] = useState<CreatorData>({
    niche: '',
    targetAudience: '',
    contentGoals: [],
    currentChallenges: []
  })
  const [goalInput, setGoalInput] = useState('')
  const [challengeInput, setChallengeInput] = useState('')
  const [strategy, setStrategy] = useState('')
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
      setStrategy(data.analysis || data.error)
    } catch (error) {
      setStrategy('Error generating strategy')
    }
    setLoading(false)
  }

  const addGoal = () => {
    if (goalInput.trim()) {
      setFormData({ ...formData, contentGoals: [...formData.contentGoals, goalInput] })
      setGoalInput('')
    }
  }

  const addChallenge = () => {
    if (challengeInput.trim()) {
      setFormData({ ...formData, currentChallenges: [...formData.currentChallenges, challengeInput] })
      setChallengeInput('')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-5xl font-bold text-center text-white mb-4">
          AI Content Empire Builder
        </h1>
        <p className="text-center text-gray-300 mb-12 text-xl">
          Build your personal brand, grow your audience, and monetize your content
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Creator Information</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white mb-2">Your Niche</label>
                <input
                  type="text"
                  value={formData.niche}
                  onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:border-purple-400 focus:outline-none"
                  placeholder="e.g., Tech Education, Lifestyle, Fitness"
                  required
                />
              </div>
              <div>
                <label className="block text-white mb-2">Target Audience</label>
                <input
                  type="text"
                  value={formData.targetAudience}
                  onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:border-purple-400 focus:outline-none"
                  placeholder="Who are you creating content for?"
                  required
                />
              </div>
              <div>
                <label className="block text-white mb-2">Content Goals</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={goalInput}
                    onChange={(e) => setGoalInput(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/30 focus:border-purple-400 focus:outline-none"
                    placeholder="Add a content goal"
                  />
                  <button
                    type="button"
                    onClick={addGoal}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.contentGoals.map((goal, index) => (
                    <span key={index} className="px-3 py-1 bg-purple-500/30 text-white rounded-full">
                      {goal}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-white mb-2">Current Challenges</label>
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
                  {formData.currentChallenges.map((challenge, index) => (
                    <span key={index} className="px-3 py-1 bg-pink-500/30 text-white rounded-full">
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
                {loading ? 'Building Strategy...' : 'Generate Content Empire Strategy'}
              </button>
            </form>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Your Content Empire Strategy</h2>
            {strategy ? (
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-gray-200 text-sm">{strategy}</pre>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-400">
                <p>Enter your creator information to receive your personalized content empire strategy</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
