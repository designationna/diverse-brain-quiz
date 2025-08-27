export { };

declare global {
  interface Score {
    learningStyle: LearningStyle
    score: number
  }

  interface SynonymMap {
    [id: string]: {
      [lang: string]: {
        main: string // Hauptbegriff
        synonyms: string[] // alternative Begriffe
      }
    }
  }

  interface TermEntry {
    id: string
    names: {
      [lang: string]: {
        main: string
        synonyms: string[]
      }
    }
    svg: string
    audio: {
      [lang: string]: string
    }
  }

  type LearningStyle = "visual" | "auditory" | "verbal" | "mixed" | null

  type QuizPhase =
    | 'pickLearningStyle'
    | 'showTutorial'
    | 'showQuiz'
    | 'recallTerms'
    | 'showEvaluation'

  type GuessValidity = "Valid" | "Duplicate" | "Invalid"
}