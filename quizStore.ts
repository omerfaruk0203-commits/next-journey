import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Subject, ExamType } from "@/data/questions"

export interface QuizProgress {
  subject: Subject
  correctCount: number
  wrongCount: number
  totalQuestions: number
  averageDifficulty: number
  timestamp: number
}

export interface UserStats {
  totalCorrect: number
  totalWrong: number
  totalQuestions: number
  subjects: Record<Subject, QuizProgress | undefined>
  streak: number
  lastActivityDate: string
}

interface QuizState {
  // Quiz Session State
  currentDifficulty: number
  selectedAnswer: number | null
  isAnswered: boolean
  sessionScore: { correct: number; wrong: number }
  showAnalysis: boolean
  
  // User Stats
  userStats: UserStats
  
  // Actions
  setCurrentDifficulty: (difficulty: number) => void
  setSelectedAnswer: (index: number | null) => void
  setIsAnswered: (answered: boolean) => void
  addCorrectAnswer: () => void
  addWrongAnswer: () => void
  toggleAnalysis: () => void
  resetSession: () => void
  updateSubjectStats: (subject: Subject, progress: QuizProgress) => void
  getUserAccuracy: () => number
  getSubjectAccuracy: (subject: Subject) => number
}

const initialStats: UserStats = {
  totalCorrect: 0,
  totalWrong: 0,
  totalQuestions: 0,
  subjects: {},
  streak: 0,
  lastActivityDate: new Date().toISOString().split("T")[0],
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentDifficulty: 5,
      selectedAnswer: null,
      isAnswered: false,
      sessionScore: { correct: 0, wrong: 0 },
      showAnalysis: false,
      userStats: initialStats,

      // Actions
      setCurrentDifficulty: (difficulty) => set({ currentDifficulty: difficulty }),
      setSelectedAnswer: (index) => set({ selectedAnswer: index }),
      setIsAnswered: (answered) => set({ isAnswered: answered }),
      
      addCorrectAnswer: () => {
        set((state) => {
          const newScore = {
            correct: state.sessionScore.correct + 1,
            wrong: state.sessionScore.wrong,
          }
          const newStats = {
            ...state.userStats,
            totalCorrect: state.userStats.totalCorrect + 1,
            totalQuestions: state.userStats.totalQuestions + 1,
          }
          return {
            sessionScore: newScore,
            userStats: newStats,
            currentDifficulty: Math.min(10, state.currentDifficulty + 0.5),
          }
        })
      },
      
      addWrongAnswer: () => {
        set((state) => {
          const newScore = {
            correct: state.sessionScore.correct,
            wrong: state.sessionScore.wrong + 1,
          }
          const newStats = {
            ...state.userStats,
            totalWrong: state.userStats.totalWrong + 1,
            totalQuestions: state.userStats.totalQuestions + 1,
          }
          return {
            sessionScore: newScore,
            userStats: newStats,
            currentDifficulty: Math.max(1, state.currentDifficulty - 0.5),
          }
        })
      },
      
      toggleAnalysis: () => set((state) => ({ showAnalysis: !state.showAnalysis })),
      
      resetSession: () => {
        set({
          selectedAnswer: null,
          isAnswered: false,
          sessionScore: { correct: 0, wrong: 0 },
          showAnalysis: false,
        })
      },
      
      updateSubjectStats: (subject, progress) => {
        set((state) => ({
          userStats: {
            ...state.userStats,
            subjects: {
              ...state.userStats.subjects,
              [subject]: progress,
            },
          },
        }))
      },
      
      getUserAccuracy: () => {
        const state = get()
        if (state.userStats.totalQuestions === 0) return 0
        return (
          (state.userStats.totalCorrect / state.userStats.totalQuestions) * 100
        )
      },
      
      getSubjectAccuracy: (subject: Subject) => {
        const state = get()
        const subjectStats = state.userStats.subjects[subject]
        if (!subjectStats || subjectStats.totalQuestions === 0) return 0
        return (subjectStats.correctCount / subjectStats.totalQuestions) * 100
      },
    }),
    {
      name: "quiz-store",
      partialize: (state) => ({
        userStats: state.userStats,
      }),
    }
  )
)
