import { ref, computed, watch, onMounted } from 'vue'
import { useTerms } from '@/composables/useTerms'


const DISPLAY_TERM_COUNT = 2

const learningStyle = ref<LearningStyle>(null)
const phase = ref<QuizPhase>('pickLearningStyle')

let termsPromise: Promise<TermEntry[]> | null = null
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
  if (terms.value.length > 0) {
    return terms.value
  }

  // avoids multiple loads of terms
  if (!termsPromise) {
    termsPromise = useTerms().then(result => {
      terms.value = result
      termsPromise = null
      return result
    })
  }

  return termsPromise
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
    if (phase.value == 'showEvaluation') {
      return
    }

    const score = {
      score: guessedTerms.value.length,
      learningStyle: learningStyle.value,
    }
    
    $fetch('/api/score', {
      method: 'POST',
      body: { score }
    })

    setTimeout(() => {
      phase.value = 'showEvaluation'
    }, 1000)
  }

  // returns true if guess has already been accounted for
  function onGuess(guess: string): GuessValidity {
    for (const term of selectedTerms.value) {
      for (const lang of Object.keys(term.names)) {
        const entry = term.names[lang]
        const allValid = [entry.main, ...entry.synonyms].map(n => n.toLowerCase())

        if (allValid.includes(guess)) {
          const mainName = term.names[locale.value]?.main || term.id

          // Verhindere Duplikate
          if (!guessedTerms.value.includes(mainName)) {
            guessedTerms.value.push(mainName)
            return 'Valid'
          } else {
            return 'Duplicate'
          }

        }
      }
    }

    if (guessedTerms.value.length === selectedTerms.value.length) {
      showEvaluation()
    }

    return 'Invalid'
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
