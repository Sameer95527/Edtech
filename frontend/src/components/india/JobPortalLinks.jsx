import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Search, TrendingUp, MapPin } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card'
import { Button } from '../ui/Button'
import { JOB_PORTALS, REGIONAL_JOB_HUBS } from '../../config/indiaConfig'

const JobPortalLinks = ({ subject, learningLevel }) => {
  // Generate search query based on subject
  const generateSearchQuery = (portal) => {
    const subjectMap = {
      'Java': 'Java Developer',
      'Python': 'Python Developer',
      'JavaScript': 'JavaScript Developer',
      'React': 'React Developer',
      'Node.js': 'Node.js Developer',
      'C++': 'C++ Developer',
      'Data Science': 'Data Scientist',
      'Machine Learning': 'ML Engineer',
      'Web Development': 'Web Developer',
      'Mobile Development': 'Mobile Developer',
      'DevOps': 'DevOps Engineer',
      'Cloud Computing': 'Cloud Engineer',
      'Cybersecurity': 'Security Analyst',
      'UI/UX': 'UI UX Designer',
      'Digital Marketing': 'Digital Marketing Executive'
    }

    const jobTitle = subjectMap[subject] || `${subject} Developer`
    
    // Add experience level
    let experienceQuery = ''
    if (learningLevel?.toLowerCase().includes('beginner')) {
      experienceQuery = ' fresher'
    } else if (learningLevel?.toLowerCase().includes('intermediate')) {
      experienceQuery = ' 1-3 years'
    } else if (learningLevel?.toLowerCase().includes('advanced')) {
      experienceQuery = ' 3-5 years'
    }

    return jobTitle + experienceQuery
  }

  const getJobPortalUrl = (portal, query) => {
    const encodedQuery = encodeURIComponent(query)
    
    switch (portal.id) {
      case 'naukri':
        return `${portal.url}${encodedQuery}-jobs`
      case 'internshala':
        return `${portal.url}${encodedQuery.toLowerCase().replace(/\s+/g, '-')}-jobs`
      case 'linkedin-india':
        return `${portal.url}${encodedQuery}&location=India`
      case 'angellist':
        return `${portal.url}${encodedQuery}`
      case 'indeed-india':
        return `${portal.url}${encodedQuery}`
      case 'shine':
        return `${portal.url}${encodedQuery}`
      default:
        return portal.url
    }
  }

  const searchQuery = generateSearchQuery()

  // Get salary expectations based on level
  const getSalaryRange = () => {
    if (learningLevel?.toLowerCase().includes('beginner')) {
      return '₹3-6 LPA'
    } else if (learningLevel?.toLowerCase().includes('intermediate')) {
      return '₹6-12 LPA'
    } else if (learningLevel?.toLowerCase().includes('advanced')) {
      return '₹12-25 LPA'
    }
    return '₹3-15 LPA'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Search className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Search Jobs in India</h3>
          <p className="text-sm text-muted-foreground">
            Find {searchQuery} opportunities • Expected: {getSalaryRange()}
          </p>
        </div>
      </div>

      {/* Job Portals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {JOB_PORTALS.map((portal, index) => {
          const portalUrl = getJobPortalUrl(portal, searchQuery)
          
          return (
            <motion.div
              key={portal.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all hover:scale-105 cursor-pointer border-2 hover:border-primary/40">
                <CardContent className="p-5">
                  <div className="space-y-4">
                    {/* Portal Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-lg mb-1">{portal.name}</h4>
                        <p className="text-xs text-muted-foreground">{portal.description}</p>
                      </div>
                      {portal.popular && (
                        <span className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full">
                          Popular
                        </span>
                      )}
                    </div>

                    {/* Features */}
                    <div className="space-y-2">
                      {portal.features.slice(0, 3).map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm">
                          <span className="text-primary mt-0.5">•</span>
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Search Button */}
                    <Button
                      onClick={() => window.open(portalUrl, '_blank')}
                      className="w-full"
                      size="sm"
                    >
                      <Search className="w-4 h-4 mr-2" />
                      Search {searchQuery}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Regional Job Hubs */}
      <Card className="glass border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Top Tech Hubs in India
          </CardTitle>
          <CardDescription>
            Cities with highest demand for {subject} professionals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {REGIONAL_JOB_HUBS.slice(0, 8).map((hub, index) => (
              <motion.div
                key={hub.city}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-3 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20"
              >
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <h4 className="font-semibold text-sm">{hub.city}</h4>
                </div>
                <div className="space-y-1">
                  {hub.industries.slice(0, 2).map((industry, idx) => (
                    <p key={idx} className="text-xs text-muted-foreground">
                      • {industry}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tips Section */}
      <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start gap-3">
          <span className="text-2xl">💼</span>
          <div className="flex-1">
            <h4 className="font-semibold mb-2">Job Search Tips for India</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Create profiles on multiple portals for better visibility</span>
              </div>
              <div className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Update your resume with relevant {subject} projects</span>
              </div>
              <div className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Focus on Bengaluru, Hyderabad, Pune for tech roles</span>
              </div>
              <div className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Apply during campus placements if you're a student</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fresher Resources */}
      {learningLevel?.toLowerCase().includes('beginner') && (
        <div className="p-4 bg-green-500/5 border border-green-500/20 rounded-lg">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🎓</span>
            <div>
              <h4 className="font-semibold mb-2 text-green-700 dark:text-green-400">
                Resources for Freshers
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                As a beginner, focus on these platforms that specifically cater to freshers and internships
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open('https://internshala.com/internships', '_blank')}
                >
                  Browse Internships
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open('https://www.naukri.com/fresher-jobs', '_blank')}
                >
                  Fresher Jobs
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.open('https://www.linkedin.com/jobs/entry-level-jobs/', '_blank')}
                >
                  Entry-Level Roles
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default JobPortalLinks
