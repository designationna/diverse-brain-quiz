import { ref, computed, watch, onMounted } from 'vue'
import { useTerms, type TermEntry } from '@/composables/useTerms'

type LearningStyle = "visual" | "auditory" | "verbal" | "mixed" | null

type QuizPhase =
  | 'pickLearningStyle'
  | 'showTutorial'
  | 'showQuiz'
  | 'recallTerms'
  | 'showEvaluation'

const DISPLAY_TERM_COUNT = 3

const learningStyle = ref<LearningStyle>(null)
const phase = ref<QuizPhase>('pickLearningStyle')

const terms = ref<TermEntry[]>([])
const shuffledTerms = ref<TermEntry[]>([])

const selectedTerms = computed(() =>
  shuffledTerms.value.slice(0, DISPLAY_TERM_COUNT)
)

const guessedTerms = ref<string[]>([])
const currentTermIndex = ref(0)

export function useQuiz() {
  const { $i18n } = useNuxtApp()
  const { locale } = $i18n

  const missedTerms = computed(() =>
    selectedTerms.value
      .map(t => t.names[locale.value]?.main || t.id)
      .filter(name => !guessedTerms.value.includes(name))
  )

  async function initTerms() {
    terms.value = await useTerms()
  }

  function resetQuiz() {
    phase.value = 'pickLearningStyle'
    shuffledTerms.value = terms.value.sort(() => 0.5 - Math.random())
    guessedTerms.value = []
    currentTermIndex.value = 0
    learningStyle.value = null
  }

  function showTutorial() {
    phase.value = 'showTutorial'
  }

  function showQuiz() {
    shuffledTerms.value = terms.value.sort(() => 0.5 - Math.random())
    phase.value = 'showQuiz'
    const interval = setInterval(() => {
      if (currentTermIndex.value >= selectedTerms.value.length - 1) {
        recallTerms()
        clearInterval(interval)
      } else {
        currentTermIndex.value++
      }
    }, 5000)
  }

  function recallTerms() {
    phase.value = 'recallTerms'
  }

  function showEvaluation() {
    try {
      fetch("http://localhost:3001/api/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          score: {
            score: guessedTerms.value.length,
            mode: learningStyle.value,
          },
        }),
      })
    } finally {
      phase.value = 'showEvaluation'
    }
  }

  // returns true if guess has already been accounted for
  function onGuess(event: KeyboardEvent): boolean {
    const target = event.target as HTMLInputElement
    const guess = target.value.trim().toLowerCase()

    for (const term of selectedTerms.value) {
      for (const lang of Object.keys(term.names)) {
        const entry = term.names[lang]
        const allValid = [entry.main, ...entry.synonyms].map(n => n.toLowerCase())

        if (allValid.includes(guess)) {
          const mainName = term.names[locale.value]?.main || term.id

          // Verhindere Duplikate
          if (!guessedTerms.value.includes(mainName)) {
            guessedTerms.value.push(mainName)
            target.value = ""
          } else {
            return true
          }

        }
      }
    }

    if (guessedTerms.value.length === selectedTerms.value.length) {
      setTimeout(showEvaluation, 1000)
    }

    return false
  }


  function startQuiz(ls: LearningStyle) {
    learningStyle.value = ls
    showTutorial()
  }

  onMounted(initTerms)

  return {
    learningStyle,
    selectedTerms,
    guessedTerms,
    currentTermIndex,
    missedTerms,
    onGuess,
    resetQuiz,
    showQuiz,
    showEvaluation,
    startQuiz,
    phase
  }
}
