import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, GraduationCap, Briefcase, Sparkles } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { useSessionStore } from '../store/store'
import { sessionsAPI, chatAPI } from '../lib/api'
import { useToast } from '../components/ui/Toast'

export default function SessionSetup() {
  const navigate = useNavigate()
  const toast = useToast()
  const [searchParams] = useSearchParams()
  const mode = searchParams.get('mode')
  const setCurrentSession = useSessionStore((state) => state.setCurrentSession)
  
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    // Education mode
    subject: '',
    learning_level: '',
    application: '',
    // Business mode
    business_type: '',
    location: '',
    business_idea: ''
  })

  // Check if user is authenticated
  React.useEffect(() => {
    const token = localStorage.getItem('token')
    console.log('SessionSetup - Token exists:', !!token)
    if (!token) {
      console.error('No authentication token found!')
      toast.error('Please login first')
      navigate('/login')
    }
  }, [])

  const subjects = [
    'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'Go', 'Rust', 
    'C#', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'Other'
  ]

  const applications = [
    'Career Guidance & Job Roles',
    'Learning Path & Roadmap',
    'Project Ideas & Practice',
    'Skills & Certifications',
    'Interview Preparation',
    'Freelancing & Remote Work',
    'Open Source Contribution',
    'Industry Best Practices'
  ]

  const learningLevels = [
    {
      level: 'Complete Beginner',
      description: 'Never coded before, need step-by-step guidance and fundamentals',
      icon: '🌱'
    },
    {
      level: 'Basic Knowledge',
      description: 'Know some basics, need structured learning path and practice',
      icon: '📚'
    },
    {
      level: 'Intermediate',
      description: 'Comfortable with syntax, want to build real projects',
      icon: '🔨'
    },
    {
      level: 'Advanced',
      description: 'Experienced developer, looking for optimization and best practices',
      icon: '🚀'
    }
  ]

  const businessTypes = [
    'Startup', 'Restaurant', 'E-commerce', 'SaaS', 'Retail Store',
    'Consulting', 'Manufacturing', 'Healthcare', 'Education', 'Other'
  ]

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleNext = () => {
    if (mode === 'education' && step === 1 && !formData.subject) return
    if (mode === 'education' && step === 2 && !formData.learning_level) return
    if (mode === 'business' && step === 1 && !formData.business_type) return
    
    setStep(step + 1)
  }

  const handleBack = () => {
    if (step === 1) {
      navigate('/dashboard')
    } else {
      setStep(step - 1)
    }
  }

  const handleStart = async () => {
    setLoading(true)
    
    try {
      console.log('Creating session with data:', {
        mode,
        ...(mode === 'education' ? {
          subject: formData.subject,
          learning_level: formData.learning_level,
          application: formData.application,
          project_idea: formData.project_idea
        } : {
          business_type: formData.business_type,
          location: formData.location,
          business_idea: formData.business_idea
        })
      })

      // Check token before creating session
      const token = localStorage.getItem('token')
      console.log('Token before API call:', token ? 'EXISTS' : 'MISSING')
      if (!token) {
        toast.error('You must be logged in to create a session')
        navigate('/login')
        return
      }

      // Create session with details
      const sessionData = {
        mode,
        current_stage: mode === 'education' ? 'guidance' : 'started',
        ...(mode === 'education' ? {
          subject: formData.subject,
          learning_level: formData.learning_level,
          application: formData.application,
          project_idea: formData.project_idea
        } : {
          business_type: formData.business_type,
          location: formData.location,
          business_idea: formData.business_idea
        })
      }

      const response = await sessionsAPI.create(sessionData)
      console.log('Session created:', response.data)
      setCurrentSession(response.data)

      // For education mode, navigate to guidance page
      // For business mode, go directly to chat
      if (mode === 'education') {
        console.log('Navigating to guidance page...')
        navigate(`/guidance/${response.data.id}`, {
          state: {
            sessionId: response.data.id,
            sessionData: {
              subject: formData.subject,
              learning_level: formData.learning_level,
              application: formData.application
            }
          }
        })
      } else {
        // Business mode - send initial message and go to chat
        const message = `I have a ${formData.business_type} business idea${formData.location ? ` in ${formData.location}` : ''}. ${formData.business_idea}`
        
        console.log('Sending initial message:', message)
        
        await chatAPI.sendMessage({
          message,
          session_id: response.data.id
        })

        console.log('Navigating to chat...')
        navigate(`/chat/${response.data.id}`)
      }
    } catch (error) {
      console.error('Failed to create session:', error)
      console.error('Error details:', error.response?.data)
      toast.error(`Failed to start session: ${error.response?.data?.detail || error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const isEducation = mode === 'education'

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4 glow"
          >
            {isEducation ? (
              <GraduationCap className="w-8 h-8 text-primary" />
            ) : (
              <Briefcase className="w-8 h-8 text-primary" />
            )}
          </motion.div>
          <h1 className="text-3xl font-bold mb-2">
            {isEducation ? '🎓 Education Mode' : '💼 Business Mode'}
          </h1>
          <p className="text-muted-foreground">
            {isEducation 
              ? 'Let\'s set up your learning journey'
              : 'Prepare your business pitch'}
          </p>
        </div>

        <Card className="glass border-primary/20">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <div className="flex gap-2">
                {(isEducation ? [1, 2, 3] : [1, 2, 3]).map((s) => (
                  <div
                    key={s}
                    className={`h-2 w-12 rounded-full transition-all ${
                      s <= step ? 'bg-primary' : 'bg-primary/20'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                Step {step}/3
              </span>
            </div>
            <CardTitle>
              {isEducation 
                ? step === 1 ? 'Choose Your Subject' 
                  : step === 2 ? 'Your Learning Level'
                  : 'What Are You Looking For?'
                : step === 1 ? 'Business Type'
                  : step === 2 ? 'Location'
                  : 'Your Business Idea'}
            </CardTitle>
            <CardDescription>
              {isEducation
                ? step === 1 ? 'What programming language or skill do you want to explore?'
                  : step === 2 ? 'How familiar are you with this technology?'
                  : 'Select your main goal to get personalized guidance'
                : step === 1 ? 'What type of business do you want to pitch?'
                  : step === 2 ? 'Where is your business located?'
                  : 'Describe your business idea'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Education Mode Steps */}
              {isEducation && step === 1 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {subjects.map((subject) => (
                    <Button
                      key={subject}
                      variant={formData.subject === subject ? 'default' : 'outline'}
                      className="w-full"
                      onClick={() => handleChange('subject', subject)}
                    >
                      {subject}
                    </Button>
                  ))}
                </div>
              )}

              {isEducation && step === 2 && (
                <div className="space-y-3">
                  {learningLevels.map((item) => (
                    <motion.div
                      key={item.level}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        variant={formData.learning_level === item.level ? 'default' : 'outline'}
                        className="w-full h-auto p-4 flex items-start gap-3 text-left"
                        onClick={() => handleChange('learning_level', item.level)}
                      >
                        <span className="text-2xl mt-1">{item.icon}</span>
                        <div className="flex-1">
                          <div className="font-semibold">{item.level}</div>
                          <div className="text-xs opacity-80 mt-1">{item.description}</div>
                        </div>
                      </Button>
                    </motion.div>
                  ))}
                </div>
              )}

              {isEducation && step === 3 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {applications.map((app) => {
                    const icons = {
                      'Career Guidance & Job Roles': '🎯',
                      'Learning Path & Roadmap': '🗺️',
                      'Project Ideas & Practice': '💡',
                      'Skills & Certifications': '🏆',
                      'Interview Preparation': '💼',
                      'Freelancing & Remote Work': '🌐',
                      'Open Source Contribution': '🤝',
                      'Industry Best Practices': '⚡'
                    }
                    return (
                      <motion.div
                        key={app}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button
                          variant={formData.application === app ? 'default' : 'outline'}
                          className="w-full h-auto p-4 flex items-center gap-3 text-left justify-start"
                          onClick={() => handleChange('application', app)}
                        >
                          <span className="text-2xl">{icons[app]}</span>
                          <div className="font-medium text-sm">{app}</div>
                        </Button>
                      </motion.div>
                    )
                  })}
                </div>
              )}

              {/* Business Mode Steps */}
              {!isEducation && step === 1 && (
                <div className="grid grid-cols-2 gap-3">
                  {businessTypes.map((type) => (
                    <Button
                      key={type}
                      variant={formData.business_type === type ? 'default' : 'outline'}
                      className="w-full"
                      onClick={() => handleChange('business_type', type)}
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              )}

              {!isEducation && step === 2 && (
                <div>
                  <Input
                    placeholder="e.g., New York, USA"
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                  />
                </div>
              )}

              {!isEducation && step === 3 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Describe Your Business Idea
                    </label>
                    <textarea
                      className="w-full min-h-[120px] px-3 py-2 rounded-md border border-input bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="E.g., A sustainable coffee shop using only locally sourced ingredients..."
                      value={formData.business_idea}
                      onChange={(e) => handleChange('business_idea', e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={handleBack}
                  disabled={loading}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
                
                {(isEducation && step < 3) || (!isEducation && step < 3) ? (
                  <Button
                    className="flex-1 glow"
                    onClick={handleNext}
                    disabled={
                      (isEducation && step === 1 && !formData.subject) ||
                      (isEducation && step === 2 && !formData.learning_level) ||
                      (isEducation && step === 3 && !formData.application) ||
                      (!isEducation && step === 1 && !formData.business_type)
                    }
                  >
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    className="flex-1 glow"
                    onClick={handleStart}
                    disabled={loading || (!isEducation && !formData.business_idea)}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                        Starting...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Start Session
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
