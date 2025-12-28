import { useState, useEffect } from "react"
import { BookOpen, PenTool } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import ExamTypeScreen from "@/components/ExamTypeScreen"
import HomeScreen from "@/components/HomeScreen"
import QuizScreen from "@/components/QuizScreen"
import StatsScreen from "@/components/StatsScreen"
import QuestionBankScreen from "@/components/QuestionBankScreen"
import SettingsScreen from "@/components/SettingsScreen"
import VIPCheckoutScreen from "@/components/VIPCheckoutScreen"
import BottomTabBar, { type TabType } from "@/components/BottomTabBar"
import { useProgress } from "@/hooks/use-progress"
import { useStreak } from "@/hooks/use-streak"
import type { Subject, ExamType, Question } from "@/data/questions"

const examTypeNames = { 
  lisans: 'Lisans', 
  onlisans: 'Önlisans', 
  ortaogretim: 'Ortaöğretim' 
};

type AppScreen = "examType" | "home" | "quiz" | "stats" | "questionBank" | "settings" | "vipQuiz" | "vipCheckout"

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 }
}

export default function Home() {
  const [selectedExamType, setSelectedExamType] = useState<ExamType | null>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("selectedExamType") as ExamType | null
    }
    return null
  })

  useEffect(() => {
    if (selectedExamType) {
      localStorage.setItem("selectedExamType", selectedExamType)
    }
  }, [selectedExamType])

  const [currentScreen, setCurrentScreen] = useState<AppScreen>(selectedExamType ? "home" : "examType")
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)
  const [selectedTopic, setSelectedTopic] = useState<string | undefined>(undefined)
  const [vipQuestion, setVipQuestion] = useState<Question | null>(null)
  const [activeTab, setActiveTab] = useState<TabType>("home")

  const { markTopicCompleted } = useProgress()
  const { incrementStreak } = useStreak()

  const handleQuizComplete = (topic: string, correct: number, total: number) => {
    if (selectedExamType && selectedSubject && selectedTopic && total >= 3) {
      markTopicCompleted(selectedExamType, selectedSubject, topic, correct, total)
      incrementStreak()
    }
  }

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const handleExamTypeSelect = (examType: ExamType) => {
    setSelectedExamType(examType)
    setCurrentScreen("home")
    setActiveTab("home")
  }

  const handleSubjectSelect = (subject: Subject, topic?: string) => {
    setSelectedSubject(subject)
    setSelectedTopic(topic)
    setCurrentScreen("quiz")
  }

  const handleBackToHome = () => {
    setCurrentScreen("home")
    setActiveTab("home")
    setSelectedSubject(null)
    setSelectedTopic(undefined)
  }

  const handleBackToQuestionBank = () => {
    setCurrentScreen("questionBank")
    setActiveTab("questionBank")
    setSelectedSubject(null)
    setSelectedTopic(undefined)
  }

  const handleChangeExamType = () => {
    setCurrentScreen("examType")
    setSelectedExamType(null)
    setSelectedSubject(null)
  }

  const handleVIPQuestionStart = (question: Question) => {
    setVipQuestion(question)
    setCurrentScreen("vipQuiz")
  }

  const handleVIPQuizBack = () => {
    setCurrentScreen("home")
    setActiveTab("home")
    setVipQuestion(null)
  }

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab)
    switch (tab) {
      case "home":
        setCurrentScreen("home")
        break
      case "questionBank":
        setCurrentScreen("questionBank")
        break
      case "stats":
        setCurrentScreen("stats")
        break
      case "settings":
        setCurrentScreen("settings")
        break
    }
  }

  const handleGoVIP = () => {
    setCurrentScreen("vipCheckout")
  }

  const handleVIPCheckoutBack = () => {
    setCurrentScreen("settings")
    setActiveTab("settings")
  }

  const handleVIPSuccess = () => {
    setCurrentScreen("home")
    setActiveTab("home")
  }

  const showHeader = currentScreen !== "quiz" && currentScreen !== "vipQuiz" && currentScreen !== "examType" && currentScreen !== "vipCheckout"
  const showBottomNav = currentScreen !== "quiz" && currentScreen !== "vipQuiz" && currentScreen !== "examType" && currentScreen !== "vipCheckout"

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header - scroll ile kaybolur */}
      <AnimatePresence>
        {showHeader && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-background/80 backdrop-blur-lg border-b border-border sticky top-0 z-50"
          >
            <div className="px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-foreground">
                    Kpss<span className="text-muted-foreground font-medium">GPT</span>
                  </h1>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {/* VIP Indicator or other header actions could go here */}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          {currentScreen === "examType" && (
            <motion.div
              key="examType"
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="min-h-full bg-background"
            >
              <ExamTypeScreen onSelectExamType={handleExamTypeSelect} />
            </motion.div>
          )}

          {currentScreen === "quiz" && selectedSubject && (
            <motion.div
              key="quiz"
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="min-h-full bg-background"
            >
              <QuizScreen 
                examType={selectedExamType!} 
                subject={selectedSubject} 
                onBack={selectedTopic ? handleBackToQuestionBank : handleBackToHome}
                topic={selectedTopic}
                onQuizComplete={handleQuizComplete}
              />
            </motion.div>
          )}

          {currentScreen === "vipQuiz" && vipQuestion && (
            <motion.div
              key="vipQuiz"
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="min-h-full bg-background"
            >
              <QuizScreen 
                examType={selectedExamType!}
                subject={vipQuestion.subject} 
                onBack={handleVIPQuizBack}
                specificQuestion={vipQuestion}
              />
            </motion.div>
          )}

          {currentScreen === "home" && selectedExamType && (
            <motion.div
              key="home"
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <HomeScreen
                examType={selectedExamType}
                onSubjectSelect={handleSubjectSelect}
                onOpenSettings={() => handleTabChange("settings")}
                onChangeExamType={handleChangeExamType}
                onVIPQuestionStart={handleVIPQuestionStart}
              />
            </motion.div>
          )}

          {currentScreen === "questionBank" && (
            <motion.div
              key="questionBank"
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <QuestionBankScreen examType={selectedExamType!} onStartQuiz={handleSubjectSelect} />
            </motion.div>
          )}

          {currentScreen === "stats" && (
            <motion.div
              key="stats"
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <StatsScreen onBack={() => handleTabChange("home")} />
            </motion.div>
          )}

          {currentScreen === "settings" && (
            <motion.div
              key="settings"
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <SettingsScreen 
                currentExamType={selectedExamType}
                onChangeExamType={handleChangeExamType}
                onGoVIP={handleGoVIP}
              />
            </motion.div>
          )}

          {currentScreen === "vipCheckout" && (
            <motion.div
              key="vipCheckout"
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="min-h-full bg-background"
            >
              <VIPCheckoutScreen 
                onBack={handleVIPCheckoutBack}
                onSuccess={handleVIPSuccess}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      {showBottomNav && (
        <BottomTabBar activeTab={activeTab} onTabChange={handleTabChange} />
      )}
    </div>
  )
}
