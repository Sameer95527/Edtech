import React, { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, ArrowLeft, Sparkles, Bot, User, CheckCircle2, Trophy, X, Minimize2, Maximize2 } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import { TypingIndicator } from '../components/ui/Loader'
import { useSessionStore, useChatStore, useAuthStore } from '../store/store'
import { chatAPI, sessionsAPI, evaluationAPI } from '../lib/api'
import { cn } from '../lib/utils'
import { useToast } from '../components/ui/Toast'

export default function Chat() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()
  const user = useAuthStore((state) => state.user)
  const { currentSession, setCurrentSession } = useSessionStore()
  const { messages, setMessages, addMessage, isTyping, setTyping } = useChatStore()
  
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isFloating, setIsFloating] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    // Check if coming from Guidance page (floating mode)
    if (location.state?.fromGuidance) {
      setIsFloating(true)
    }
    
    loadSession()
    loadMessages()
  }, [sessionId])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const loadSession = async () => {
    try {
      const response = await sessionsAPI.getOne(sessionId)
      setCurrentSession(response.data)
    } catch (error) {
      console.error('Failed to load session:', error)
      navigate('/dashboard')
    }
  }

  const loadMessages = async () => {
    try {
      const response = await chatAPI.getMessages(sessionId)
      // Don't add any default messages - start with whatever is in the database
      // If database is empty, chat starts fresh
      setMessages(response.data || [])
    } catch (error) {
      console.error('Failed to load messages:', error)
      setMessages([]) // Empty messages on error
    } finally {
      setLoading(false)
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input,
      created_at: new Date().toISOString()
    }

    addMessage(userMessage)
    setInput('')
    setTyping(true)

    try {
      const response = await chatAPI.sendMessage({
        message: input,
        session_id: parseInt(sessionId)
      })

      const aiMessage = {
        id: Date.now() + 1,
        role: response.data.agent_type,
        content: response.data.message,
        agent_type: response.data.agent_type,
        created_at: new Date().toISOString()
      }

      addMessage(aiMessage)

      // Update session if needed
      if (response.data.session_update) {
        await sessionsAPI.update(sessionId, response.data.session_update)
        await loadSession()
      }
    } catch (error) {
      console.error('Failed to send message:', error)
      addMessage({
        id: Date.now() + 1,
        role: 'error',
        content: 'Sorry, something went wrong. Please try again.',
        created_at: new Date().toISOString()
      })
    } finally {
      setTyping(false)
    }
  }

  const handleEvaluate = async () => {
    if (messages.length < 5) {
      toast.warning('Continue the conversation to get evaluated! Send at least 5 messages.')
      return
    }

    try {
      const response = await evaluationAPI.evaluate({ session_id: parseInt(sessionId) })
      toast.success('Evaluation complete! Viewing your report...')
      navigate(`/report/${response.data.report.id}`)
    } catch (error) {
      console.error('Failed to evaluate:', error)
      toast.error(error.response?.data?.detail || 'Evaluation failed. Please try again.')
    }
  }

  const getAgentIcon = (role) => {
    switch (role) {
      case 'user':
        return <User className="w-5 h-5" />
      case 'mentor':
        return <Sparkles className="w-5 h-5 text-blue-400" />
      case 'client':
        return <Bot className="w-5 h-5 text-purple-400" />
      case 'evaluator':
        return <CheckCircle2 className="w-5 h-5 text-green-400" />
      default:
        return <Bot className="w-5 h-5 text-primary" />
    }
  }

  const getAgentName = (role) => {
    switch (role) {
      case 'user':
        return user?.username || 'You'
      case 'mentor':
        return 'AI Mentor'
      case 'client':
        return 'Client/Investor'
      case 'evaluator':
        return 'Evaluator'
      default:
        return 'AI'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mb-4" />
          <p className="text-muted-foreground">Loading session...</p>
        </div>
      </div>
    )
  }

  // Floating Chat Window
  if (isFloating) {
    return (
      <AnimatePresence>
        {!isMinimized && (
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
                      {currentSession?.subject || 'Chat'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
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
                    onClick={() => navigate(-1)}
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
                          'max-w-[75%] rounded-2xl px-3 py-2 text-sm',
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'glass border border-primary/20'
                        )}
                      >
                        {message.role !== 'user' && (
                          <p className="text-xs font-semibold text-primary mb-1">
                            {getAgentName(message.role)}
                          </p>
                        )}
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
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
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                    placeholder="Ask me anything..."
                    className="flex-1 text-sm"
                    disabled={isTyping}
                  />
                  <Button 
                    onClick={handleSend} 
                    disabled={isTyping || !input.trim()} 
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
        {isMinimized && (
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
    )
  }

  // Full Screen Chat (original layout)
  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      {/* Header */}
      <div className="border-b border-primary/10 glass sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-lg font-bold">
                  {currentSession?.mode === 'education' ? '🎓 Education Mode' : '💼 Business Mode'}
                </h1>
                <p className="text-xs text-muted-foreground">
                  {currentSession?.subject || currentSession?.business_type || 'AI Simulation'}
                </p>
              </div>
            </div>
            <Button onClick={handleEvaluate} className="glow">
              <Trophy className="w-4 h-4 mr-2" />
              Get Evaluated
            </Button>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 container mx-auto px-4 py-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-4">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={message.id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  'flex gap-3',
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {message.role !== 'user' && (
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 glow">
                    {getAgentIcon(message.role)}
                  </div>
                )}
                
                <div
                  className={cn(
                    'max-w-[70%] rounded-2xl px-4 py-3',
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground ml-auto'
                      : 'glass border border-primary/20'
                  )}
                >
                  {message.role !== 'user' && (
                    <p className="text-xs font-semibold text-primary mb-1">
                      {getAgentName(message.role)}
                    </p>
                  )}
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>

                {message.role === 'user' && (
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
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
              className="flex gap-3 items-start"
            >
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 glow">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <TypingIndicator />
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-primary/10 glass sticky bottom-0">
        <div className="container mx-auto px-4 py-4">
          <div className="max-w-4xl mx-auto flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your message..."
              className="flex-1"
              disabled={isTyping}
            />
            <Button onClick={handleSend} disabled={isTyping || !input.trim()} className="glow">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
