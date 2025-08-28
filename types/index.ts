export { };

declare global {
  interface Score {
    selectedTerms: TermEntry['id'][];
    guessedTerms: TermEntryGuess[];
    learningStyle: string;
    beginTime: string;
    endTime: string;
    lang: string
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

  interface TermEntryGuess {
    lang: string
    id: TermEntry['id']
    guessedString: string
    guessTime: number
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