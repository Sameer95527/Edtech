import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar } from 'recharts'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function ProgressComparison({ reports }) {
  if (!reports || reports.length === 0) return null

  // Prepare data for charts
  const progressData = reports.slice().reverse().map((report, index) => ({
    session: `Session ${index + 1}`,
    overall: report.overall_score,
    technical: report.technical_score,
    communication: report.communication_score,
    creativity: report.creativity_score,
    business: report.business_sense_score || report.technical_score,
    date: new Date(report.created_at).toLocaleDateString()
  }))

  // Calculate improvement
  const calculateImprovement = (field) => {
    if (reports.length < 2) return { value: 0, trend: 'neutral' }
    const latest = reports[0][field]
    const previous = reports[1][field]
    const diff = latest - previous
    return {
      value: diff.toFixed(1),
      trend: diff > 0 ? 'up' : diff < 0 ? 'down' : 'neutral'
    }
  }

  const improvements = {
    overall: calculateImprovement('overall_score'),
    technical: calculateImprovement('technical_score'),
    communication: calculateImprovement('communication_score'),
    creativity: calculateImprovement('creativity_score')
  }

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-green-500" />
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-red-500" />
    return <Minus className="w-4 h-4 text-gray-500" />
  }

  const getTrendColor = (trend) => {
    if (trend === 'up') return 'text-green-500'
    if (trend === 'down') return 'text-red-500'
    return 'text-gray-500'
  }

  // Calculate category averages
  const categoryAverages = {
    technical: (reports.reduce((acc, r) => acc + r.technical_score, 0) / reports.length).toFixed(1),
    communication: (reports.reduce((acc, r) => acc + r.communication_score, 0) / reports.length).toFixed(1),
    creativity: (reports.reduce((acc, r) => acc + r.creativity_score, 0) / reports.length).toFixed(1),
    business: (reports.reduce((acc, r) => acc + (r.business_sense_score || r.technical_score), 0) / reports.length).toFixed(1)
  }

  const categoryData = [
    { name: 'Technical', average: parseFloat(categoryAverages.technical), current: reports[0].technical_score },
    { name: 'Communication', average: parseFloat(categoryAverages.communication), current: reports[0].communication_score },
    { name: 'Creativity', average: parseFloat(categoryAverages.creativity), current: reports[0].creativity_score },
    { name: 'Business', average: parseFloat(categoryAverages.business), current: reports[0].business_sense_score || reports[0].technical_score }
  ]

  return (
    <div className="space-y-6">
      {/* Improvement Cards */}
      {reports.length >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Overall', field: 'overall' },
            { label: 'Technical', field: 'technical' },
            { label: 'Communication', field: 'communication' },
            { label: 'Creativity', field: 'creativity' }
          ].map((item, index) => (
            <Card key={index} className="glass border-primary/10">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  {getTrendIcon(improvements[item.field].trend)}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className={`text-2xl font-bold ${getTrendColor(improvements[item.field].trend)}`}>
                    {improvements[item.field].value > 0 ? '+' : ''}
                    {improvements[item.field].value}
                  </span>
                  <span className="text-sm text-muted-foreground">vs last session</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      )}

      {/* Progress Over Time Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="glass border-primary/20">
          <CardHeader>
            <CardTitle>Performance Over Time</CardTitle>
            <CardDescription>Track your improvement across all sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="session" stroke="#888" />
                  <YAxis domain={[0, 10]} stroke="#888" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(0, 0, 0, 0.9)', 
                      border: '1px solid #00ffff',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="overall" 
                    stroke="#00ffff" 
                    strokeWidth={3}
                    name="Overall Score"
                    dot={{ r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="technical" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Technical"
                    dot={{ r: 3 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="communication" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="Communication"
                    dot={{ r: 3 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="creativity" 
                    stroke="#a855f7" 
                    strokeWidth={2}
                    name="Creativity"
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Category Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="glass border-primary/20">
          <CardHeader>
            <CardTitle>Current vs Average Performance</CardTitle>
            <CardDescription>See how your latest session compares to your average</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis domain={[0, 10]} stroke="#888" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(0, 0, 0, 0.9)', 
                      border: '1px solid #00ffff',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="average" fill="#666" name="Your Average" />
                  <Bar dataKey="current" fill="#00ffff" name="Latest Session" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="glass border-primary/20">
          <CardHeader>
            <CardTitle>📊 Performance Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <p className="text-sm font-semibold text-primary mb-2">🎯 Best Category</p>
                <p className="text-lg font-bold">
                  {Object.entries(categoryAverages).reduce((a, b) => parseFloat(a[1]) > parseFloat(b[1]) ? a : b)[0]}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Average: {Math.max(...Object.values(categoryAverages).map(parseFloat))}/10
                </p>
              </div>

              <div className="p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
                <p className="text-sm font-semibold text-yellow-500 mb-2">💪 Focus Area</p>
                <p className="text-lg font-bold">
                  {Object.entries(categoryAverages).reduce((a, b) => parseFloat(a[1]) < parseFloat(b[1]) ? a : b)[0]}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Average: {Math.min(...Object.values(categoryAverages).map(parseFloat))}/10
                </p>
              </div>

              <div className="p-4 rounded-lg bg-green-500/5 border border-green-500/20">
                <p className="text-sm font-semibold text-green-500 mb-2">📈 Total Sessions</p>
                <p className="text-lg font-bold">{reports.length}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Sessions completed
                </p>
              </div>

              <div className="p-4 rounded-lg bg-purple-500/5 border border-purple-500/20">
                <p className="text-sm font-semibold text-purple-500 mb-2">⭐ Highest Score</p>
                <p className="text-lg font-bold">
                  {Math.max(...reports.map(r => r.overall_score))}/10
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Your best performance
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
