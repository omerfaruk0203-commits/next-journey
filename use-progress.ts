import { useState, useEffect, useCallback } from "react"

interface TopicProgress {
  completedAt: string
  correctCount: number
  totalCount: number
  percentage: number
}

interface SubjectProgress {
  [topic: string]: TopicProgress
}

interface ExamProgress {
  [subject: string]: SubjectProgress
}

interface ProgressData {
  [examType: string]: ExamProgress
}

const STORAGE_KEY = "kpss_gpt_progress"

export function useProgress() {
  const [progress, setProgress] = useState<ProgressData>({})

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setProgress(JSON.parse(stored))
      } catch (e) {
        console.error("Failed to parse progress data")
      }
    }
  }, [])

  const saveProgress = useCallback((data: ProgressData) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    setProgress(data)
  }, [])

  const markTopicCompleted = useCallback((
    examType: string,
    subject: string,
    topic: string,
    correctCount: number,
    totalCount: number
  ) => {
    const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0
    
    setProgress(prev => {
      const newProgress = {
        ...prev,
        [examType]: {
          ...prev[examType],
          [subject]: {
            ...prev[examType]?.[subject],
            [topic]: {
              completedAt: new Date().toISOString(),
              correctCount,
              totalCount,
              percentage,
            }
          }
        }
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress))
      return newProgress
    })
  }, [])

  const getTopicProgress = useCallback((
    examType: string,
    subject: string,
    topic: string
  ): TopicProgress | null => {
    return progress[examType]?.[subject]?.[topic] || null
  }, [progress])

  const getSubjectProgress = useCallback((
    examType: string,
    subject: string
  ): { completed: number; total: number; percentage: number } => {
    const subjectData = progress[examType]?.[subject]
    if (!subjectData) {
      return { completed: 0, total: 0, percentage: 0 }
    }
    
    const topics = Object.keys(subjectData)
    const completedTopics = topics.filter(t => subjectData[t].percentage >= 80).length
    
    return {
      completed: completedTopics,
      total: topics.length,
      percentage: topics.length > 0 ? Math.round((completedTopics / topics.length) * 100) : 0
    }
  }, [progress])

  const isTopicCompleted = useCallback((
    examType: string,
    subject: string,
    topic: string
  ): boolean => {
    const topicData = progress[examType]?.[subject]?.[topic]
    return topicData ? topicData.percentage >= 80 : false
  }, [progress])

  const resetProgress = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setProgress({})
  }, [])

  return {
    progress,
    markTopicCompleted,
    getTopicProgress,
    getSubjectProgress,
    isTopicCompleted,
    resetProgress,
  }
}
