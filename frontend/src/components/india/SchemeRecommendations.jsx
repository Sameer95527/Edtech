import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Award, TrendingUp, Users, Briefcase } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card'
import { Button } from '../ui/Button'
import { GOVERNMENT_SCHEMES } from '../../config/indiaConfig'

const SchemeRecommendations = ({ sessionData }) => {
  // Determine which schemes to recommend based on user profile
  const getRecommendedSchemes = () => {
    const mode = sessionData?.mode || 'education'
    const learningLevel = sessionData?.learning_level || ''
    const subject = sessionData?.subject || ''
    const recommended = []

    if (mode === 'education') {
      // For students learning tech skills - PMKVY is relevant
      // PMKVY covers: IT/ITeS, Electronics, Telecom, etc.
      const pmkvy = GOVERNMENT_SCHEMES.find(s => s.id === 'pmkvy')
      pmkvy.relevance = `Learn ${subject} through government-certified training centers. PMKVY offers free courses in IT, Software Development, and related tech skills.`
      recommended.push(pmkvy)
      
      // NSP for students who need financial aid
      const nsp = GOVERNMENT_SCHEMES.find(s => s.id === 'nsp')
      nsp.relevance = `Get scholarship to study ${subject}. NSP provides financial assistance for students pursuing technical education.`
      recommended.push(nsp)
      
      // NAP for practical training
      const nap = GOVERNMENT_SCHEMES.find(s => s.id === 'nap')
      nap.relevance = `Get paid apprenticeship in ${subject} companies. Earn while you learn with monthly stipend.`
      recommended.push(nap)
      
      // Add DDU-GKY only for beginners from rural areas
      if (learningLevel.toLowerCase().includes('beginner')) {
        const ddugky = GOVERNMENT_SCHEMES.find(s => s.id === 'ddu-gky')
        ddugky.relevance = `Free residential training in ${subject} with guaranteed job placement. Best for rural youth starting their career.`
        recommended.push(ddugky)
      }
    } else if (mode === 'business') {
      // Business mode: Startup India, MUDRA, Stand-Up India
      const startupIndia = GOVERNMENT_SCHEMES.find(s => s.id === 'startup-india')
      startupIndia.relevance = 'Start your tech business with government support, tax benefits, and funding opportunities.'
      recommended.push(startupIndia)
      
      const mudra = GOVERNMENT_SCHEMES.find(s => s.id === 'mudra')
      mudra.relevance = 'Get loans up to ₹10 lakhs for your business without collateral.'
      recommended.push(mudra)
      
      const standupIndia = GOVERNMENT_SCHEMES.find(s => s.id === 'standup-india')
      standupIndia.relevance = 'Special scheme for women and SC/ST entrepreneurs with loans up to ₹1 crore.'
      recommended.push(standupIndia)
    }

    return recommended.filter(Boolean) // Remove undefined
  }

  const schemes = getRecommendedSchemes()

  const getSchemeIcon = (category) => {
    switch (category) {
      case 'skill-training':
        return Award
      case 'scholarship':
        return TrendingUp
      case 'entrepreneurship':
        return Briefcase
      case 'employment':
        return Users
      default:
        return Award
    }
  }

  const getSchemeColor = (category) => {
    switch (category) {
      case 'skill-training':
        return 'text-blue-500'
      case 'scholarship':
        return 'text-green-500'
      case 'entrepreneurship':
        return 'text-purple-500'
      case 'employment':
        return 'text-orange-500'
      default:
        return 'text-primary'
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <span className="text-2xl">🏛️</span>
        </div>
        <div>
          <h3 className="text-xl font-bold">Government Schemes for You</h3>
          <p className="text-sm text-muted-foreground">
            Recommended based on your profile • Ministry of Skill Development & Entrepreneurship
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {schemes.map((scheme, index) => {
          const Icon = getSchemeIcon(scheme.category)
          const colorClass = getSchemeColor(scheme.category)

          return (
            <motion.div
              key={scheme.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${
                        scheme.category === 'skill-training' ? 'from-blue-500/20 to-blue-500/5' :
                        scheme.category === 'scholarship' ? 'from-green-500/20 to-green-500/5' :
                        scheme.category === 'entrepreneurship' ? 'from-purple-500/20 to-purple-500/5' :
                        'from-orange-500/20 to-orange-500/5'
                      } flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${colorClass}`} />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{scheme.name}</CardTitle>
                        <CardDescription className="text-xs mt-1">
                          {scheme.ministry}
                        </CardDescription>
                      </div>
                    </div>
                    {scheme.popular && (
                      <span className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                        Popular
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {scheme.relevance && (
                    <div className="p-3 bg-primary/5 border-l-4 border-primary rounded">
                      <p className="text-sm font-medium text-primary">
                        Why this is relevant for you:
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {scheme.relevance}
                      </p>
                    </div>
                  )}

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {scheme.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase">
                      Eligibility
                    </h4>
                    <ul className="space-y-1">
                      {scheme.eligibility.map((criterion, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <span className="text-primary mt-1">•</span>
                          <span>{criterion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {scheme.benefits && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-muted-foreground uppercase">
                        Benefits
                      </h4>
                      <ul className="space-y-1">
                        {scheme.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <span className="text-green-500 mt-1">✓</span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-3 border-t">
                    <Button
                      onClick={() => window.open(scheme.url, '_blank')}
                      className="w-full"
                      variant="outline"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Apply Now on Official Portal
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start gap-3">
          <span className="text-2xl">💡</span>
          <div>
            <h4 className="font-semibold mb-2">Need Help Applying?</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Visit your nearest Common Service Center (CSC) for assistance with online applications,
              or contact the scheme helpline numbers listed on their official websites.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.open('https://www.csc.gov.in/findCsc', '_blank')}
              >
                Find Nearest CSC
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.open('https://www.india.gov.in/my-government/schemes', '_blank')}
              >
                All Government Schemes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SchemeRecommendations
