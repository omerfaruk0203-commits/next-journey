import { useState, useEffect } from "react"

interface StreakData {
  currentStreak: number
  lastLoginDate: string
  longestStreak: number
}

const STREAK_KEY = "kpss_gpt_streak"

const getTodayDate = (): string => {
  return new Date().toISOString().split("T")[0]
}

const getYesterdayDate = (): string => {
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  return yesterday.toISOString().split("T")[0]
}

export function useStreak() {
  const [streakData, setStreakData] = useState<StreakData>({
    currentStreak: 0,
    lastLoginDate: "",
    longestStreak: 0,
  })

  useEffect(() => {
    const loadAndUpdateStreak = () => {
      try {
        const stored = localStorage.getItem(STREAK_KEY)
        const today = getTodayDate()
        const yesterday = getYesterdayDate()

        if (stored) {
          const data: StreakData = JSON.parse(stored)
          
          if (data.lastLoginDate === today) {
            setStreakData(data)
            return
          }

          if (data.lastLoginDate === yesterday) {
            const newStreak = data.currentStreak + 1
            const newData: StreakData = {
              currentStreak: newStreak,
              lastLoginDate: today,
              longestStreak: Math.max(data.longestStreak, newStreak),
            }
            localStorage.setItem(STREAK_KEY, JSON.stringify(newData))
            setStreakData(newData)
          } else {
            const newData: StreakData = {
              currentStreak: 1,
              lastLoginDate: today,
              longestStreak: Math.max(data.longestStreak, 1),
            }
            localStorage.setItem(STREAK_KEY, JSON.stringify(newData))
            setStreakData(newData)
          }
        } else {
          const newData: StreakData = {
            currentStreak: 1,
            lastLoginDate: today,
            longestStreak: 1,
          }
          localStorage.setItem(STREAK_KEY, JSON.stringify(newData))
          setStreakData(newData)
        }
      } catch (error) {
        console.error("Streak verisi yüklenirken hata:", error)
        setStreakData({
          currentStreak: 1,
          lastLoginDate: getTodayDate(),
          longestStreak: 1,
        })
      }
    }

    loadAndUpdateStreak()
  }, [])

  const incrementStreak = () => {
    const today = getTodayDate()
    if (streakData.lastLoginDate !== today) {
      const yesterday = getYesterdayDate()
      let newStreak = 1
      
      if (streakData.lastLoginDate === yesterday) {
        newStreak = streakData.currentStreak + 1
      }
      
      const newData: StreakData = {
        currentStreak: newStreak,
        lastLoginDate: today,
        longestStreak: Math.max(streakData.longestStreak, newStreak),
      }
      localStorage.setItem(STREAK_KEY, JSON.stringify(newData))
      setStreakData(newData)
    }
  }

  return {
    currentStreak: streakData.currentStreak,
    longestStreak: streakData.longestStreak,
    lastLoginDate: streakData.lastLoginDate,
    incrementStreak,
  }
}
