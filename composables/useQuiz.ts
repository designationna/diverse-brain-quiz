// composables/useQuiz.ts
import { ref, computed, watch, onMounted } from 'vue'


type LearningStyle = "visual" | "auditory" | "verbal" | "mixed" | null;

type Term = {
    name: string
    img: string
    audio: string
}

type QuizPhase =
| 'pickLearningStyle'
| 'showTutorial'
| 'showQuiz'
| 'recallTerms'
| 'showEvaluation'

const TERM_NAMES = ['mouse', 'beer', 'dog']

const DISPLAY_TERM_COUNT = 3
    
const learningStyle = ref<LearningStyle>(null);
const phase = ref<QuizPhase>('pickLearningStyle')
const shuffledTerms = ref<Term[]>([])
const selectedTerms = computed(() => shuffledTerms.value.slice(0, DISPLAY_TERM_COUNT))

const guessed = ref<string[]>([])
const currentTermIndex = ref(0)

const missedItems = computed(() =>
  selectedTerms.value.map(t => t.name).filter(name => !guessed.value.includes(name))
)

export function useQuiz() {
    const {$i18n} = useNuxtApp()
    const { locale } = $i18n
    const TERM_POOL = computed(() => generateTerms(TERM_NAMES))

    function generateTerms(names: string[]): Term[] {
        return names.map(name => ({
            name,
            img: new URL(`/assets/terms/${name}/img.jpg`, import.meta.url).href,
            audio: new URL(`/assets/terms/${name}/${locale.value}.ogg`, import.meta.url).href,
        }))
    }

  function resetQuiz() {
    phase.value = 'pickLearningStyle'
    shuffledTerms.value = TERM_POOL.value.sort(() => 0.5 - Math.random())
    guessed.value = []
    currentTermIndex.value = 0
    learningStyle.value = null
  }

  function showTutorial() {
    phase.value = 'showTutorial'
  }

  function showQuiz() {
    shuffledTerms.value = TERM_POOL.value.sort(() => 0.5 - Math.random())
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
    const validNames = selectedTerms.value.map(t => t.name.toLowerCase())

    if (validNames.includes(guess) && !guessed.value.includes(guess)) {
      guessed.value.push(guess)
      target.value = ""
    }

    if (guessed.value.length === selectedTerms.value.length) {
        showEvaluation()
    }
  }

  onMounted(() => {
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
