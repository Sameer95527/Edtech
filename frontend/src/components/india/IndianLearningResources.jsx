import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, BookOpen, Video, Award, DollarSign } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card'
import { Button } from '../ui/Button'
import { LEARNING_PLATFORMS } from '../../config/indiaConfig'

const IndianLearningResources = ({ subject }) => {
  // Map subjects to relevant courses
  const getCourseRecommendations = () => {
    const courseMap = {
      'Java': {
        swayam: ['Java Programming', 'Object Oriented Programming', 'Data Structures and Algorithms'],
        nptel: ['Programming in Java', 'Data Structures and Algorithms using Java', 'Advanced Java']
      },
      'Python': {
        swayam: ['Python for Data Science', 'Programming in Python', 'Machine Learning with Python'],
        nptel: ['Programming, Data Structures and Algorithms using Python', 'Python Programming', 'Deep Learning']
      },
      'JavaScript': {
        swayam: ['Web Development', 'Full Stack Development', 'Modern JavaScript'],
        nptel: ['Web Technologies', 'Internet Technologies', 'Client Server Computing']
      },
      'React': {
        swayam: ['Frontend Development', 'Modern Web Development', 'UI/UX Design'],
        nptel: ['Web Technologies', 'User Interface Design', 'Software Engineering']
      },
      'Data Science': {
        swayam: ['Data Science', 'Machine Learning', 'Statistical Methods', 'Big Data Analytics'],
        nptel: ['Data Science for Engineers', 'Machine Learning', 'Data Analytics with Python']
      },
      'Machine Learning': {
        swayam: ['Machine Learning', 'Deep Learning', 'Artificial Intelligence', 'Neural Networks'],
        nptel: ['Introduction to Machine Learning', 'Deep Learning', 'Pattern Recognition']
      },
      'Web Development': {
        swayam: ['Web Development', 'Full Stack Development', 'Frontend Technologies'],
        nptel: ['Web Technologies', 'Database Management Systems', 'Software Engineering']
      }
    }

    return courseMap[subject] || {
      swayam: ['Computer Science Fundamentals', 'Programming Basics', 'Software Development'],
      nptel: ['Programming Methodology', 'Computer Programming', 'Software Engineering']
    }
  }

  const courses = getCourseRecommendations()

  // Get platform-specific info
  const swayamPlatform = LEARNING_PLATFORMS.find(p => p.id === 'swayam')
  const nptelPlatform = LEARNING_PLATFORMS.find(p => p.id === 'nptel')
  const courseraPlatform = LEARNING_PLATFORMS.find(p => p.id === 'coursera-india')
  const udemyPlatform = LEARNING_PLATFORMS.find(p => p.id === 'udemy-india')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-bold">Indian Learning Platforms</h3>
          <p className="text-sm text-muted-foreground">
            Free government courses and affordable Indian platforms for {subject}
          </p>
        </div>
      </div>

      {/* Free Government Platforms */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 text-xs font-semibold bg-green-500/10 text-green-600 dark:text-green-400 rounded-full">
            100% FREE • Government of India
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* SWAYAM */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="h-full border-2 border-green-500/30 bg-gradient-to-br from-green-500/5 to-transparent">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-green-600" />
                      {swayamPlatform?.name}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {swayamPlatform?.description}
                    </CardDescription>
                  </div>
                  <span className="px-2 py-1 text-xs font-bold bg-green-500/20 text-green-700 dark:text-green-400 rounded">
                    FREE
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2">Recommended Courses:</h4>
                  <ul className="space-y-2">
                    {courses.swayam.map((course, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Video className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Award className="w-4 h-4" />
                    <span>Government-recognized certificates</span>
                  </div>
                  <Button
                    onClick={() => window.open(swayamPlatform?.url, '_blank')}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Browse SWAYAM Courses
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* NPTEL */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="h-full border-2 border-blue-500/30 bg-gradient-to-br from-blue-500/5 to-transparent">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Video className="w-5 h-5 text-blue-600" />
                      {nptelPlatform?.name}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {nptelPlatform?.description}
                    </CardDescription>
                  </div>
                  <span className="px-2 py-1 text-xs font-bold bg-blue-500/20 text-blue-700 dark:text-blue-400 rounded">
                    FREE
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2">Recommended Courses:</h4>
                  <ul className="space-y-2">
                    {courses.nptel.map((course, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Video className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Award className="w-4 h-4" />
                    <span>IIT/IISc faculty lectures</span>
                  </div>
                  <Button
                    onClick={() => window.open(nptelPlatform?.url, '_blank')}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Browse NPTEL Courses
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Affordable Paid Platforms */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full">
            AFFORDABLE • Indian Pricing
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Coursera India */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-5">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold">{courseraPlatform?.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {courseraPlatform?.description}
                    </p>
                  </div>
                  <DollarSign className="w-5 h-5 text-primary" />
                </div>
                
                <div className="flex flex-wrap gap-2 text-xs">
                  {courseraPlatform?.features.slice(0, 3).map((feature, idx) => (
                    <span key={idx} className="px-2 py-1 bg-primary/10 rounded">
                      {feature}
                    </span>
                  ))}
                </div>

                <Button
                  onClick={() => window.open(`${courseraPlatform?.url}${subject?.toLowerCase().replace(/\s+/g, '-')}`, '_blank')}
                  className="w-full"
                  size="sm"
                  variant="outline"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Explore Coursera India
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Udemy India */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="p-5">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold">{udemyPlatform?.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {udemyPlatform?.description}
                    </p>
                  </div>
                  <DollarSign className="w-5 h-5 text-primary" />
                </div>
                
                <div className="flex flex-wrap gap-2 text-xs">
                  {udemyPlatform?.features.slice(0, 3).map((feature, idx) => (
                    <span key={idx} className="px-2 py-1 bg-primary/10 rounded">
                      {feature}
                    </span>
                  ))}
                </div>

                <Button
                  onClick={() => window.open(`${udemyPlatform?.url}${subject?.toLowerCase().replace(/\s+/g, '-')}/`, '_blank')}
                  className="w-full"
                  size="sm"
                  variant="outline"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Explore Udemy India
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Learning Tips */}
      <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start gap-3">
          <span className="text-2xl">💡</span>
          <div>
            <h4 className="font-semibold mb-2">Learning Tips</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
              <div>• Start with FREE SWAYAM/NPTEL courses first</div>
              <div>• Earn government-recognized certificates</div>
              <div>• IIT/IISc faculty teach on NPTEL</div>
              <div>• Coursera India has financial aid options</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IndianLearningResources
