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

const guessed = ref<string[]>([])
const currentTermIndex = ref(0)

// const missedItems = computed(() =>
//   selectedTerms.value
//     .map(t => t.names[locale.value]?.main || t.id)
//     .filter(name => !guessed.value.includes(name))
// )
const missedItems = computed(() => {return []})

export function useQuiz() {
  const { $i18n } = useNuxtApp()
  const { locale } = $i18n

  async function initTerms() {
    terms.value = await useTerms()
  }

  function resetQuiz() {
    phase.value = 'pickLearningStyle'
    shuffledTerms.value = terms.value.sort(() => 0.5 - Math.random())
    guessed.value = []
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
    }, 2000)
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
            score: guessed.value.length,
            mode: learningStyle.value,
          },
        }),
      })
    } finally {
      phase.value = 'showEvaluation'
    }
  }

  function onGuess(event: KeyboardEvent) {
    const target = event.target as HTMLInputElement
    const guess = target.value.trim().toLowerCase()

    const validGuesses = selectedTerms.value.flatMap(term => {
      const langNames = term.names[locale.value]
      if (!langNames) return []
      return [langNames.main, ...langNames.synonyms].map(n => n.toLowerCase())
    })

    if (validGuesses.includes(guess) && !guessed.value.includes(guess)) {
      guessed.value.push(guess)
      target.value = ""
    }

    if (guessed.value.length === selectedTerms.value.length) {
      showEvaluation()
    }
  }

  onMounted(async () => {
    await initTerms()
    watch(learningStyle, (val) => {
      if (val) {
        showTutorial()
      }
    })
  })

  return {
    learningStyle,
    selectedTerms,
    guessed,
    currentTermIndex,
    missedItems,
    onGuess,
    resetQuiz,
    showQuiz,
    showEvaluation,
    phase
  }
}
