import { useTerms } from '@/composables/useTerms'


const DISPLAY_TERM_COUNT = 10

const learningStyle = ref<LearningStyle>(null)
const phase = ref<QuizPhase>('pickLearningStyle')

let termsPromise: Promise<TermEntry[]> | null = null
const terms = ref<TermEntry[]>([])
const shuffledTerms = ref<TermEntry[]>([])

const selectedTerms = computed(() =>
  shuffledTerms.value.slice(0, DISPLAY_TERM_COUNT)
)

const guessedTerms = ref<TermEntryGuess[]>([])
const currentTermIndex = ref(0)
const beginTime = ref('') // begin of recall phase as iso string

const guessTime = ref(new Date()) // resets after each guess

export function useQuiz() {
  const { $i18n } = useNuxtApp()
  const { locale } = $i18n

  const missedTerms = computed(() =>
    selectedTerms.value.filter(
      term => !guessedTerms.value.some(guess => guess.id === term.id)
    )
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
    beginTime.value = ''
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
    beginTime.value = getIsoTime()
    guessTime.value = new Date()

  }

  function showEvaluation() {
    if (phase.value == 'showEvaluation' || !learningStyle.value) {
      return
    }

    const score : Score = {
      selectedTerms: selectedTerms.value.map(x => x.id),
      guessedTerms: guessedTerms.value,
      learningStyle: learningStyle.value,
      beginTime: beginTime.value,
      endTime: getIsoTime(),
      lang: locale.value
    }
    
    $fetch('/api/score', {
      method: 'POST',
      body: score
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
          // Verhindere Duplikate
          if (!guessedTerms.value.some(x => x.id == term.id)) {
            guessedTerms.value.push({
              guessedString: guess,
              id: term.id,
              lang: lang,
              guessTime: (new Date().getTime() - guessTime.value?.getTime()) / 1000
            })
            guessTime.value = new Date()
            return 'Valid'
          } else {
            guessTime.value = new Date()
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

  function getIsoTime(): string {
    return new Date().toISOString();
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
