import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BookOpen, Target, Map, Briefcase, GraduationCap, Lightbulb, 
  MessageCircle, ArrowLeft, Sparkles, Award, TrendingUp, Clock,
  Code, CheckCircle, Star, ExternalLink, ChevronRight, Send, Bot, User, X, Minimize2, Trophy, Download, Globe
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { useToast } from '../components/ui/Toast'
import { TypingIndicator } from '../components/ui/Loader'
import { chatAPI, evaluationAPI } from '../lib/api'
import { useChatStore } from '../store/store'
import { cn } from '../lib/utils'
import { SUPPORTED_LANGUAGES } from '../config/indiaConfig'
import { t, getLanguageName } from '../config/translations'
import SchemeRecommendations from '../components/india/SchemeRecommendations'
import JobPortalLinks from '../components/india/JobPortalLinks'
import IndianLearningResources from '../components/india/IndianLearningResources'

export default function Guidance() {
  const navigate = useNavigate()
  const location = useLocation()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(true)
  const [guidanceData, setGuidanceData] = useState(null)
  const [showChat, setShowChat] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState(() => {
    return localStorage.getItem('preferredLanguage') || 'en'
  })
  const [expandedSections, setExpandedSections] = useState({
    schemes: true,
    jobs: true,
    learning: true
  })
  const messagesEndRef = useRef(null)
  
  const { messages, addMessage, isTyping, setTyping } = useChatStore()
  const setMessages = useChatStore((state) => state.setMessages)

  const { sessionId, sessionData } = location.state || {}

  useEffect(() => {
    if (!sessionId || !sessionData) {
      toast.error('Session data not found')
      navigate('/dashboard')
      return
    }

    // Fetch initial guidance from AI only once
    fetchGuidance()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // Empty dependency array - run only once on mount

  const fetchGuidance = async (languageCode = selectedLanguage) => {
    setLoading(true)
    try {
      console.log('Fetching guidance for session:', sessionId)
      console.log('Session data:', sessionData)
      console.log('Language:', languageCode)
      
      // Get language preference for guidance
      const langName = getLanguageName(languageCode).name
      const languageInstruction = languageCode !== 'en' 
        ? `\n\n[CRITICAL: Respond ENTIRELY in ${langName} language. Translate ALL content including career overview, skills, projects, job roles - everything must be in ${langName}. Only keep technical terms in English if they have no ${langName} translation.]`
        : ''
      
      // Send initial message to get structured guidance
      const initialMessage = `You are a career guidance expert. I need COMPLETE, DETAILED career guidance for:${languageInstruction}
- Subject: ${sessionData.subject}
- Experience Level: ${sessionData.learning_level}
- Interest: ${sessionData.application}

IMPORTANT: Provide a COMPLETE response with ALL sections fully detailed. Do not truncate or cut off any section.

Structure your response EXACTLY like this:

**CAREER PATH OVERVIEW:**
Write 4-5 COMPLETE paragraphs (minimum 300 words) covering:
Paragraph 1: What ${sessionData.subject} developers actually do day-to-day in the industry
Paragraph 2: Current market demand, job growth trends, and why it's a great career choice
Paragraph 3: Salary expectations - Junior: $XX-XX, Mid-Level: $XX-XX, Senior: $XX-XX, with location variations
Paragraph 4: Career progression path from beginner → junior → mid → senior → architect/lead
Paragraph 5: Top companies hiring (Google, Microsoft, Amazon, specific startups in this domain)

**ESSENTIAL SKILLS:**
List 10-12 specific skills (one per line with bullet points):
• Core ${sessionData.subject} fundamentals (syntax, data structures, OOP)
• Popular frameworks (Spring Boot, Hibernate, React, etc.)
• Database skills (SQL, NoSQL)
• Version control (Git, GitHub)
• Testing frameworks
• Cloud platforms (AWS, Azure, GCP)
• DevOps basics (Docker, Kubernetes)
• Soft skills (problem-solving, communication)
[Add 4 more specific skills]

**LEARNING ROADMAP:**
Create a detailed 10-step roadmap with timeframes:
1. [Month 1-2] Master fundamentals - Learn ${sessionData.subject} syntax, variables, loops, functions
2. [Month 3-4] Data Structures & Algorithms - Arrays, LinkedLists, Trees, practice on LeetCode
3. [Month 4-5] Object-Oriented Programming - Classes, inheritance, polymorphism
4. [Month 5-6] Learn popular framework (Spring Boot/React/Django based on language)
5. [Month 6-7] Database fundamentals - SQL queries, database design
6. [Month 7-8] Build 3-4 projects - Add to GitHub portfolio
7. [Month 8-9] Learn testing - Unit tests, integration tests
8. [Month 9-10] Study system design basics - APIs, microservices
9. [Month 10-11] Contribute to open-source projects on GitHub
10. [Month 11-12] Prepare for interviews - Mock interviews, coding practice

**JOB ROLES:**
List 12-15 real job titles with brief descriptions:
• Junior ${sessionData.subject} Developer - Entry-level coding and bug fixes
• ${sessionData.subject} Software Engineer - Full development lifecycle
• Backend Developer - Server-side logic and APIs
• Full-Stack Developer - Both frontend and backend
• DevOps Engineer - CI/CD and cloud deployment
• QA Engineer - Testing and quality assurance
[Add 9 more specific roles with descriptions]

**RECOMMENDED RESOURCES:**
Provide 15-20 REAL resources with ACTUAL URLs (extremely important):

Online Courses (with real links):
• "Complete ${sessionData.subject} Bootcamp" - https://www.udemy.com/course/complete-java-masterclass
• "${sessionData.subject} for Beginners" - https://www.coursera.org/learn/java-programming
• [Add 3 more with real Udemy/Coursera/edX links]

YouTube Channels:
• Programming with Mosh - Full ${sessionData.subject} Tutorial
• freeCodeCamp.org - ${sessionData.subject} Course
• Traversy Media - ${sessionData.subject} Crash Course
[Add 2 more]

Practice Platforms (with URLs):
• LeetCode - https://leetcode.com/problemset/all/ - 1000+ coding problems
• HackerRank - https://www.hackerrank.com/domains/java - Language-specific practice
• CodeWars - https://www.codewars.com - Kata challenges
• Exercism - https://exercism.org/tracks/java - Mentored practice

Books:
• "Head First ${sessionData.subject}" by Kathy Sierra & Bert Bates
• "Effective ${sessionData.subject}" by Joshua Bloch
[Add 2 more with actual authors]

Internship & Job Platforms:
• LinkedIn Jobs - https://www.linkedin.com/jobs
• Indeed - https://www.indeed.com
• Internshala - https://internshala.com (for internships in India)
• AngelList - https://angel.co/jobs (for startups)
• GitHub Jobs - https://github.com/jobs

Documentation & Community:
• Official ${sessionData.subject} Docs - [Provide actual URL]
• Stack Overflow - https://stackoverflow.com/questions/tagged/${sessionData.subject.toLowerCase()}
• Reddit r/learn${sessionData.subject} - https://reddit.com/r/learn${sessionData.subject.toLowerCase()}

**PROJECT IDEAS:**
List 10-12 hands-on projects with detailed descriptions:
1. **Calculator App** - Build a basic calculator with GUI to practice syntax and logic. Technologies: Core ${sessionData.subject}, Swing/JavaFX
2. **To-Do List Manager** - CRUD operations with local storage/database. Add user authentication. Technologies: ${sessionData.subject}, SQLite, JDBC
3. **Weather Dashboard** - Fetch data from OpenWeatherMap API and display it beautifully. Technologies: REST APIs, JSON parsing
4. **E-commerce Product Catalog** - Build a shopping cart with product listing, cart management. Technologies: Backend + Database
5. **Blog Platform** - User registration, create/edit posts, comments. Technologies: Full-stack with Spring Boot
[Add 7 more progressively complex projects]

Make EVERY section COMPLETE and DETAILED. Include REAL URLs. Do not cut off any section. This is crucial for career guidance.`

      console.log('Sending message to API...')
      const response = await chatAPI.sendMessage({
        message: initialMessage,
        session_id: sessionId
      })

      console.log('=== FULL API RESPONSE ===')
      console.log('Response:', response)
      console.log('Response.data:', response.data)
      console.log('Response.data type:', typeof response.data)
      console.log('Response.data keys:', response.data ? Object.keys(response.data) : 'null')
      
      // CRITICAL DEBUG: Log the ENTIRE response text to see what we're working with
      if (response.data?.response) {
        console.log('=== FULL AI RESPONSE TEXT (first 2000 chars) ===')
        console.log(response.data.response.substring(0, 2000))
        console.log('=== Total length:', response.data.response.length, 'chars ===')
      }
      console.log('======================')
      
      // Extract the actual AI response text - handle multiple possible structures
      let aiResponseText = null
      
      if (response.data) {
        if (typeof response.data === 'string') {
          // Response is directly a string
          aiResponseText = response.data
        } else if (response.data.response) {
          // Response has a 'response' property
          aiResponseText = response.data.response
        } else if (response.data.message) {
          // Response has a 'message' property
          aiResponseText = response.data.message
        } else if (response.data.content) {
          // Response has a 'content' property
          aiResponseText = response.data.content
        } else {
          // Try to use the whole data object as string
          aiResponseText = JSON.stringify(response.data)
        }
      }
      
      console.log('Extracted AI text:', aiResponseText ? aiResponseText.substring(0, 500) : 'NULL')
      
      if (aiResponseText && aiResponseText.length > 0) {
        console.log('Calling parseGuidanceResponse...')
        parseGuidanceResponse(aiResponseText)
      } else {
        console.error('ERROR: Could not extract AI response text!')
        console.error('Full response.data:', response.data)
        throw new Error('Invalid response format from API')
      }
      
    } catch (error) {
      console.error('Failed to fetch guidance:', error)
      console.error('Error response:', error.response?.data)
      toast.error('Failed to load guidance: ' + (error.response?.data?.detail || error.message))
      
      // Set fallback data so something shows
      setGuidanceData({
        overview: `Welcome to your ${sessionData.subject} learning journey at ${sessionData.learning_level} level! We're having trouble loading the AI-generated guidance right now. Please try refreshing the page or contact support.`,
        skills: ['Loading...'],
        roadmap: ['Loading...'],
        jobs: ['Loading...'],
        resources: ['Loading...'],
        projects: ['Loading...']
      })
    } finally {
      setLoading(false)
    }
  }

  const parseGuidanceResponse = (responseText) => {
    console.log('=== PARSING AI RESPONSE ===')
    console.log('Response length:', responseText.length)
    console.log('First 300 chars:', responseText.substring(0, 300))
    
    // Initialize sections with empty values
    const sections = {
      overview: '',
      skills: [],
      roadmap: [],
      jobs: [],
      resources: [],
      projects: []
    }

    try {
      // More flexible regex patterns that handle variations
      const overviewMatch = responseText.match(/\*?\*?CAREER PATH OVERVIEW:?\*?\*?([\s\S]*?)(?=\*?\*?ESSENTIAL SKILLS|$)/i)
      const skillsMatch = responseText.match(/\*?\*?ESSENTIAL SKILLS:?\*?\*?([\s\S]*?)(?=\*?\*?LEARNING ROADMAP|$)/i)
      const roadmapMatch = responseText.match(/\*?\*?LEARNING ROADMAP:?\*?\*?([\s\S]*?)(?=\*?\*?JOB ROLES|$)/i)
      const jobsMatch = responseText.match(/\*?\*?JOB ROLES:?\*?\*?([\s\S]*?)(?=\*?\*?RECOMMENDED RESOURCES|$)/i)
      const resourcesMatch = responseText.match(/\*?\*?RECOMMENDED RESOURCES:?\*?\*?([\s\S]*?)(?=\*?\*?PROJECT IDEAS|$)/i)
      const projectsMatch = responseText.match(/\*?\*?PROJECT IDEAS:?\*?\*?([\s\S]*?)$/i)

      console.log('Match results:', {
        overview: !!overviewMatch,
        skills: !!skillsMatch,
        roadmap: !!roadmapMatch,
        jobs: !!jobsMatch,
        resources: !!resourcesMatch,
        projects: !!projectsMatch
      })

      // Extract overview text - keep formatting
      if (overviewMatch) {
        sections.overview = overviewMatch[1]
          .trim()
          .replace(/\*\*/g, '')
          .replace(/^\s*[-•*]\s*/gm, '')
        console.log('Overview extracted:', sections.overview.substring(0, 100))
      }

      // Helper function to extract list items
      const extractListItems = (text) => {
        if (!text) return []
        return text
          .split(/\n/)
          .map(line => line.trim())
          .filter(line => {
            // Keep lines that have actual content
            return line.length > 5 && 
                   !line.match(/^(\*\*|##|Online Courses|YouTube|Books|Practice|Documentation|Internship)/i)
          })
          .map(line => {
            // Clean up the line
            return line
              .replace(/^[-•*\d.)\[\]]+\s*/, '') // Remove bullets/numbers
              .replace(/\*\*/g, '') // Remove bold markers
              .trim()
          })
          .filter(line => line.length > 5)
      }

      // Extract skills
      if (skillsMatch) {
        sections.skills = extractListItems(skillsMatch[1])
        console.log('Skills extracted:', sections.skills.length, 'items')
      }

      // Extract roadmap
      if (roadmapMatch) {
        sections.roadmap = extractListItems(roadmapMatch[1])
        console.log('Roadmap extracted:', sections.roadmap.length, 'items')
      }

      // Extract jobs
      if (jobsMatch) {
        sections.jobs = extractListItems(jobsMatch[1])
        console.log('Jobs extracted:', sections.jobs.length, 'items')
      }

      // Extract resources
      if (resourcesMatch) {
        sections.resources = extractListItems(resourcesMatch[1])
        console.log('Resources extracted:', sections.resources.length, 'items')
      }

      // Extract projects
      if (projectsMatch) {
        sections.projects = extractListItems(projectsMatch[1])
        console.log('Projects extracted:', sections.projects.length, 'items')
      }

      // FALLBACK: If sections are empty, try to extract something useful
      if (sections.skills.length === 0 && sections.roadmap.length === 0) {
        console.warn('Parser found no sections! Using fallback extraction...')
        
        // Just split the entire response and show something
        const allLines = extractListItems(responseText)
        if (allLines.length > 20) {
          sections.skills = allLines.slice(0, 10)
          sections.roadmap = allLines.slice(10, 20)
          sections.jobs = allLines.slice(20, 30)
          sections.resources = allLines.slice(30, 40)
          sections.projects = allLines.slice(40, 50)
        }
      }

      // Last resort fallback
      if (!sections.overview) {
        sections.overview = responseText.substring(0, 1000)
        console.warn('No overview found, using first 1000 chars of response')
      }

      console.log('=== FINAL PARSED SECTIONS ===')
      console.log('Overview length:', sections.overview.length)
      console.log('Skills count:', sections.skills.length)
      console.log('Roadmap count:', sections.roadmap.length)
      console.log('Jobs count:', sections.jobs.length)
      console.log('Resources count:', sections.resources.length)
      console.log('Projects count:', sections.projects.length)
      console.log('=============================')

      setGuidanceData(sections)

    } catch (error) {
      console.error('Error parsing response:', error)
      // Emergency fallback - just show the raw response
      sections.overview = responseText
      sections.skills = ['Unable to parse skills - check console']
      setGuidanceData(sections)
    }
  }

  const handleOpenChat = () => {
    // Open floating chat window on the same page
    setShowChat(true)
    setIsMinimized(false)
  }

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isTyping) return

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: chatInput,
      created_at: new Date().toISOString()
    }

    addMessage(userMessage)
    setChatInput('')
    setTyping(true)

    // Scroll to bottom
    setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)

    try {
      // Get language name for context
      const langName = getLanguageName(selectedLanguage).name
      
      // Add context to the first message, including language preference
      let messageWithContext = chatInput
      
      if (messages.length === 0) {
        // First message - include full context
        messageWithContext = `I'm learning ${sessionData?.subject} at ${sessionData?.learning_level} level, interested in ${sessionData?.application}. My question: ${chatInput}`
      }
      
      // Add language instruction if not English
      if (selectedLanguage !== 'en') {
        messageWithContext = `[IMPORTANT: Please respond in ${langName} language] ${messageWithContext}`
      }

      const response = await chatAPI.sendMessage({
        message: messageWithContext,
        session_id: parseInt(sessionId)
      })

      const aiMessage = {
        id: Date.now() + 1,
        role: response.data.agent_type || 'mentor',
        content: response.data.response || response.data.message,
        agent_type: response.data.agent_type,
        created_at: new Date().toISOString()
      }

      addMessage(aiMessage)
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)
    } catch (error) {
      console.error('Failed to send message:', error)
      toast.error('Failed to send message. Please try again.')
    } finally {
      setTyping(false)
    }
  }

  const getAgentIcon = (role) => {
    if (role === 'user') return <User className="w-4 h-4" />
    return <Bot className="w-4 h-4 text-primary" />
  }

  const handleEvaluate = async () => {
    try {
      toast.loading('Generating evaluation report...')
      
      const response = await evaluationAPI.evaluate({
        session_id: parseInt(sessionId)
      })

      toast.success('Evaluation complete! Downloading report...')
      
      // Download PDF
      setTimeout(() => {
        window.open(`/api/v1/evaluation/reports/${response.data.id}/pdf`, '_blank')
      }, 1000)
      
    } catch (error) {
      console.error('Evaluation failed:', error)
      toast.error('Failed to generate evaluation')
    }
  }

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4 glow">
            <Sparkles className="w-8 h-8 text-primary animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Preparing Your Learning Journey</h2>
          <p className="text-muted-foreground mb-4">Analyzing your goals and creating personalized guidance...</p>
          <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent mx-auto" />
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'overview', label: t('overview', selectedLanguage), icon: Target },
    { id: 'skills', label: t('skills', selectedLanguage), icon: Award },
    { id: 'roadmap', label: t('roadmap', selectedLanguage), icon: Map },
    { id: 'jobs', label: t('jobRoles', selectedLanguage), icon: Briefcase },
    { id: 'resources', label: t('resources', selectedLanguage), icon: BookOpen },
    { id: 'projects', label: t('projects', selectedLanguage), icon: Lightbulb }
  ]

  return (
    <div className="min-h-screen gradient-bg p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('backToDashboard', selectedLanguage)}
          </Button>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Your <span className="text-primary">Learning Path</span>
              </h1>
              <p className="text-muted-foreground text-lg mb-4">
                {sessionData?.subject} • {sessionData?.learning_level} • {sessionData?.application}
              </p>
            </div>
            <div className="text-right space-y-2">
              {/* Language Selector - Improved UI */}
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/30 hover:border-primary/50 transition-all">
                <Globe className="w-5 h-5 text-primary" />
                <select
                  value={selectedLanguage}
                  onChange={(e) => {
                    const newLang = e.target.value
                    const oldLang = selectedLanguage
                    setSelectedLanguage(newLang)
                    localStorage.setItem('preferredLanguage', newLang)
                    const langName = getLanguageName(newLang)
                    toast.success(`${langName.flag} ${t('languageChanged', newLang)} ${langName.name}`)
                    
                    // Reload guidance in new language
                    if (oldLang !== newLang) {
                      toast.info(t('loadingContent', newLang) + ' ' + langName.name + '...')
                      // Pass the new language to fetchGuidance
                      setTimeout(() => fetchGuidance(newLang), 500)
                    }
                  }}
                  className="bg-transparent border-none outline-none cursor-pointer text-sm font-semibold text-foreground pr-2"
                >
                  {SUPPORTED_LANGUAGES.map(lang => (
                    <option key={lang.code} value={lang.code} className="bg-background text-foreground">
                      {lang.flag} {lang.native}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="inline-flex items-center px-4 py-2 rounded-lg bg-primary/10 border border-primary/20">
                <TrendingUp className="w-5 h-5 text-primary mr-2" />
                <span className="font-semibold">🇮🇳 India-focused Guidance</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'bg-primary text-black shadow-lg glow'
                      : 'bg-card hover:bg-card/80 border-2 border-border hover:border-primary/40 text-foreground'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && (
            <Card className="glass border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Career Path Overview
                </CardTitle>
                <CardDescription>
                  Explore the career opportunities in {sessionData?.subject}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!guidanceData ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mx-auto mb-4" />
                      <p className="text-muted-foreground">Generating career guidance...</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Quick Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="p-4 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20">
                        <div className="flex items-center gap-2 mb-2">
                          <Briefcase className="w-5 h-5 text-blue-500" />
                          <h4 className="font-semibold">Career Path</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">Multiple opportunities in {sessionData?.subject}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-5 h-5 text-green-500" />
                          <h4 className="font-semibold">Growth Potential</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">High demand in Indian market</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20">
                        <div className="flex items-center gap-2 mb-2">
                          <Award className="w-5 h-5 text-purple-500" />
                          <h4 className="font-semibold">Your Level</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">{sessionData?.learning_level}</p>
                      </div>
                    </div>

                    {/* Formatted Overview Text */}
                    {guidanceData.overview ? (
                      <div className="space-y-4">
                        {guidanceData.overview.split('\n\n').filter(para => para.trim()).map((paragraph, index) => {
                          // Check if paragraph is a heading (usually short and may have ":" or all caps)
                          const isHeading = paragraph.length < 100 && (paragraph.includes(':') || paragraph === paragraph.toUpperCase())
                          
                          if (isHeading) {
                            return (
                              <h3 key={index} className="text-lg font-semibold text-primary mt-6 mb-3 flex items-center gap-2">
                                <ChevronRight className="w-5 h-5" />
                                {paragraph.replace(':', '')}
                              </h3>
                            )
                          }
                          
                          return (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="p-4 rounded-lg bg-card/50 border border-border/50"
                            >
                              <p className="text-foreground/90 leading-relaxed">
                                {paragraph.split('\n').map((line, i) => (
                                  <span key={i}>
                                    {line}
                                    {i < paragraph.split('\n').length - 1 && <br />}
                                  </span>
                                ))}
                              </p>
                            </motion.div>
                          )
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <p>No career path information available yet.</p>
                        <p className="text-sm mt-2">Try refreshing the page or contact support.</p>
                      </div>
                    )}

                    {/* Key Highlights */}
                    <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                      <div className="flex items-start gap-3">
                        <Sparkles className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold mb-2">What's Next?</h4>
                          <p className="text-sm text-muted-foreground">
                            Explore the other tabs to see specific skills to learn, a step-by-step roadmap, 
                            job opportunities in India, free learning resources (SWAYAM, NPTEL), and project ideas to build your portfolio.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeTab === 'skills' && (
            <Card className="glass border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  Essential Skills to Master
                </CardTitle>
                <CardDescription>
                  Key competencies you need to develop
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {guidanceData?.skills.length > 0 ? (
                    guidanceData.skills.map((skill, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/10"
                      >
                        <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                        <span className="text-foreground">{skill}</span>
                      </motion.div>
                    ))
                  ) : (
                    <p className="col-span-2 text-muted-foreground">Loading skills...</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'roadmap' && (
            <Card className="glass border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="w-5 h-5 text-primary" />
                  Your Learning Roadmap
                </CardTitle>
                <CardDescription>
                  Step-by-step path from {sessionData?.learning_level} to expertise
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {guidanceData?.roadmap.length > 0 ? (
                    guidanceData.roadmap.map((step, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex gap-4 items-start"
                      >
                        <div className="flex flex-col items-center">
                          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 border-2 border-primary flex-shrink-0">
                            <span className="font-bold text-primary">{index + 1}</span>
                          </div>
                          {index < guidanceData.roadmap.length - 1 && (
                            <div className="w-0.5 h-full min-h-[40px] bg-primary/20 my-2" />
                          )}
                        </div>
                        <div className="flex-1 pb-6">
                          <p className="text-foreground">{step}</p>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <p className="text-muted-foreground">Loading roadmap...</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'jobs' && (
            <Card className="glass border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  Target Job Roles
                </CardTitle>
                <CardDescription>
                  Positions you can pursue with {sessionData?.subject} skills
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {guidanceData?.jobs.length > 0 ? (
                    guidanceData.jobs.map((job, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 hover:border-primary/40 transition-all cursor-pointer group"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <Briefcase className="w-5 h-5 text-primary" />
                          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                        <h3 className="font-semibold text-foreground mb-1">{job}</h3>
                      </motion.div>
                    ))
                  ) : (
                    <p className="col-span-3 text-muted-foreground">Loading job roles...</p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'resources' && (
            <>
              {/* AI-Generated Resources */}
              <Card className="glass border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    Recommended Learning Resources
                  </CardTitle>
                  <CardDescription>
                    Curated resources and documentation for {sessionData?.subject}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {guidanceData?.resources.length > 0 ? (
                      guidanceData.resources.map((resource, index) => {
                        // Extract URL if present
                        const urlMatch = resource.match(/(https?:\/\/[^\s]+)/g)
                        const url = urlMatch ? urlMatch[0] : null
                        const text = url ? resource.replace(url, '').trim() : resource
                        
                        return (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-start gap-3 p-4 rounded-lg bg-card/50 border border-border hover:border-primary/40 transition-all group"
                          >
                            <GraduationCap className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                            <div className="flex-1">
                              {url ? (
                                <a 
                                  href={url} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-foreground hover:text-primary transition-colors"
                                >
                                  {text || url}
                                  <ExternalLink className="w-3 h-3 inline ml-2 text-primary" />
                                </a>
                              ) : (
                                <p className="text-foreground">{resource}</p>
                              )}
                            </div>
                          </motion.div>
                        )
                      })
                    ) : (
                      <p className="text-muted-foreground">Loading resources...</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {activeTab === 'projects' && (
            <Card className="glass border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  {t('projectIdeas', selectedLanguage)}
                </CardTitle>
                <CardDescription>
                  Build these projects to strengthen your {sessionData?.subject} skills and create an impressive portfolio
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {guidanceData?.projects.length > 0 ? (
                    guidanceData.projects.map((project, index) => {
                      // Try to split project into title and description
                      const parts = project.split(':')
                      const title = parts[0].trim()
                      const description = parts[1]?.trim()
                      
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-5 rounded-lg bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20 hover:border-primary/40 transition-all group hover:shadow-lg"
                        >
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                              <span className="text-lg font-bold text-primary">{index + 1}</span>
                            </div>
                            <div className="flex-1">
                              <h4 className="text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                                {title}
                              </h4>
                              {description && (
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                  {description}
                                </p>
                              )}
                              <div className="flex items-center gap-2 mt-3">
                                <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded">
                                  {sessionData?.learning_level?.includes('Beginner') ? 'Beginner Friendly' : 
                                   sessionData?.learning_level?.includes('Intermediate') ? 'Intermediate Level' : 
                                   'Advanced Project'}
                                </span>
                                <span className="px-2 py-1 text-xs bg-green-500/10 text-green-600 rounded">
                                  Portfolio Builder
                                </span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )
                    })
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Code className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Loading project ideas...</p>
                    </div>
                  )}
                </div>

                {/* Project Tips */}
                <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold mb-2">Pro Tips for Building Projects</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Start with the easiest project and progressively build harder ones</li>
                        <li>• Upload your projects to GitHub to showcase to recruiters</li>
                        <li>• Add these projects to your resume and LinkedIn profile</li>
                        <li>• Document your code and write a good README file</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* Collapsible Sections with Buttons */}
        <div className="mt-8 space-y-6">
          {/* Government Schemes Section */}
          {!loading && guidanceData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Button
                onClick={() => toggleSection('schemes')}
                variant="outline"
                className="w-full h-auto py-4 px-6 justify-between text-left hover:bg-primary/5"
                size="lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-500/5 flex items-center justify-center">
                    <span className="text-xl">🏛️</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{t('schemesTitle', selectedLanguage)}</h3>
                    <p className="text-sm text-muted-foreground font-normal">
                      {expandedSections.schemes ? 'Click to hide' : t('schemesSubtitle', selectedLanguage)}
                    </p>
                  </div>
                </div>
                <ChevronRight className={cn(
                  "w-5 h-5 transition-transform",
                  expandedSections.schemes && "rotate-90"
                )} />
              </Button>
              
              <AnimatePresence>
                {expandedSections.schemes && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4">
                      <SchemeRecommendations sessionData={sessionData} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Job Portal Links Section */}
          {!loading && guidanceData && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <Button
                onClick={() => toggleSection('jobs')}
                variant="outline"
                className="w-full h-auto py-4 px-6 justify-between text-left hover:bg-primary/5"
                size="lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500/20 to-green-500/5 flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{t('jobsTitle', selectedLanguage)}</h3>
                    <p className="text-sm text-muted-foreground font-normal">
                      {expandedSections.jobs ? 'Click to hide' : t('jobsSubtitle', selectedLanguage)}
                    </p>
                  </div>
                </div>
                <ChevronRight className={cn(
                  "w-5 h-5 transition-transform",
                  expandedSections.jobs && "rotate-90"
                )} />
              </Button>
              
              <AnimatePresence>
                {expandedSections.jobs && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4">
                      <JobPortalLinks 
                        subject={sessionData?.subject} 
                        learningLevel={sessionData?.learning_level}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Learning Resources Section - Show in Resources Tab */}
          {!loading && guidanceData && activeTab === 'resources' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                onClick={() => toggleSection('learning')}
                variant="outline"
                className="w-full h-auto py-4 px-6 justify-between text-left hover:bg-primary/5"
                size="lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Free Indian Learning Platforms</h3>
                    <p className="text-sm text-muted-foreground font-normal">
                      {expandedSections.learning ? 'Click to hide' : 'Click to see SWAYAM, NPTEL & more'}
                    </p>
                  </div>
                </div>
                <ChevronRight className={cn(
                  "w-5 h-5 transition-transform",
                  expandedSections.learning && "rotate-90"
                )} />
              </Button>
              
              <AnimatePresence>
                {expandedSections.learning && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4">
                      <IndianLearningResources subject={sessionData?.subject} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        {/* Chat CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <Card className="glass border-primary/20 bg-gradient-to-br from-primary/10 to-transparent">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">Still Have Questions?</h3>
                    <p className="text-muted-foreground">
                      Get personalized answers and clarifications from your AI mentor in the interactive chat
                    </p>
                  </div>
                </div>
                <Button
                  onClick={handleOpenChat}
                  className="glow whitespace-nowrap"
                  size="lg"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Ask the Chatbot
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Floating Chat Window */}
      <AnimatePresence>
        {showChat && !isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-6 right-6 z-50 w-[450px] h-[600px] flex flex-col"
            style={{ maxHeight: 'calc(100vh - 100px)' }}
          >
            <Card className="glass border-primary/30 shadow-2xl flex flex-col h-full overflow-hidden">
              {/* Floating Header */}
              <div className="bg-gradient-to-r from-primary/20 to-primary/10 border-b border-primary/20 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center glow">
                    <Bot className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">AI Mentor</h3>
                    <p className="text-xs text-muted-foreground">
                      {selectedLanguage !== 'en' 
                        ? `${getLanguageName(selectedLanguage).flag} Responds in ${getLanguageName(selectedLanguage).name}` 
                        : sessionData?.subject || 'Chat'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8"
                    onClick={handleEvaluate}
                    title="Get Evaluated"
                  >
                    <Trophy className="w-4 h-4 text-yellow-500" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8"
                    onClick={() => setIsMinimized(true)}
                  >
                    <Minimize2 className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8"
                    onClick={() => setShowChat(false)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <AnimatePresence>
                  {messages.map((message, index) => (
                    <motion.div
                      key={message.id || index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      className={cn(
                        'flex gap-2',
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                      )}
                    >
                      {message.role !== 'user' && (
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                          {getAgentIcon(message.role)}
                        </div>
                      )}
                      
                      <div
                        className={cn(
                          'max-w-[75%] rounded-2xl px-4 py-3 text-sm',
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'glass border border-primary/20'
                        )}
                      >
                        {message.role === 'user' ? (
                          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        ) : (
                          <div className="space-y-2">
                            {message.content.split('\n\n').map((paragraph, pIndex) => {
                              // Check if it's a bullet list
                              if (paragraph.includes('- ')) {
                                const items = paragraph.split('\n').filter(line => line.trim().startsWith('- '))
                                return (
                                  <ul key={pIndex} className="space-y-1 ml-2">
                                    {items.map((item, iIndex) => (
                                      <li key={iIndex} className="flex items-start gap-2 text-sm">
                                        <span className="text-primary mt-1">•</span>
                                        <span>{item.replace('- ', '').trim()}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )
                              }
                              
                              // Check if it's a numbered list
                              if (/^\d+\./.test(paragraph.trim())) {
                                const items = paragraph.split('\n').filter(line => /^\d+\./.test(line.trim()))
                                return (
                                  <ol key={pIndex} className="space-y-1 ml-2 list-decimal list-inside">
                                    {items.map((item, iIndex) => (
                                      <li key={iIndex} className="text-sm">
                                        {item.replace(/^\d+\.\s*/, '').trim()}
                                      </li>
                                    ))}
                                  </ol>
                                )
                              }
                              
                              // Check if it's a heading (short line ending with :)
                              if (paragraph.length < 100 && paragraph.trim().endsWith(':')) {
                                return (
                                  <h4 key={pIndex} className="font-semibold text-primary mt-3 mb-1">
                                    {paragraph.replace(':', '')}
                                  </h4>
                                )
                              }
                              
                              // Regular paragraph
                              return (
                                <p key={pIndex} className="text-sm leading-relaxed">
                                  {paragraph}
                                </p>
                              )
                            })}
                          </div>
                        )}
                      </div>

                      {message.role === 'user' && (
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          {getAgentIcon(message.role)}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-2 items-start"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                    <TypingIndicator />
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t border-primary/20 p-3">
                <div className="flex gap-2">
                  <Input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                    placeholder={t('chatPlaceholder', selectedLanguage)}
                    className="flex-1 text-sm"
                    disabled={isTyping}
                  />
                  <Button 
                    onClick={handleSendMessage} 
                    disabled={isTyping || !chatInput.trim()} 
                    className="glow"
                    size="icon"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Minimized State */}
        {showChat && isMinimized && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setIsMinimized(false)}
            className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-2xl glow hover:scale-110 transition-transform"
          >
            <Bot className="w-8 h-8 text-black" />
            {messages.length > 0 && (
              <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full text-xs font-bold flex items-center justify-center text-white">
                {messages.length}
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
