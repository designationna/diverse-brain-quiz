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

  
  const TERM_POOL: Term[] = [
      {
          name: "mouse",
          img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/%D0%9C%D1%8B%D1%88%D1%8C_2.jpg/960px-%D0%9C%D1%8B%D1%88%D1%8C_2.jpg",
          audio: "https://upload.wikimedia.org/wikipedia/commons/4/40/En-us-mouse.ogg",
        },
        {
            name: "dog",
            img: "https://content.dogagingproject.org/wp-content/uploads/2020/11/helena-lopes-S3TPJCOIRoo-unsplash-scaled.jpg",
            audio: "https://upload.wikimedia.org/wikipedia/commons/1/15/En-uk-dog.ogg",
        },
        {
            name: "beer",
            img: "https://www.muenchen.travel/var/ger_muc/storage/images/_aliases/stage_large/8/2/2/1/521228-1-ger-DE/geschichten-bier-74A3745-foto-frank-stolle.jpg",
            audio: "https://upload.wikimedia.org/wikipedia/commons/c/c7/En-uk-beer.ogg",
        },
    ]
    
    const DISPLAY_TERM_COUNT = 3
    
const learningStyle = ref<LearningStyle>(null);
const phase = ref<QuizPhase>('pickLearningStyle')
const shuffledTerms = ref(TERM_POOL.sort(() => 0.5 - Math.random()))
const selectedTerms = computed(() => shuffledTerms.value.slice(0, DISPLAY_TERM_COUNT))

const guessed = ref<string[]>([])
const currentTermIndex = ref(0)

const missedItems = computed(() =>
  selectedTerms.value.map(t => t.name).filter(name => !guessed.value.includes(name))
)

export function useQuiz() {

  function resetQuiz() {
    phase.value = 'pickLearningStyle'
    shuffledTerms.value = TERM_POOL.sort(() => 0.5 - Math.random())
    guessed.value = []
    currentTermIndex.value = 0
    learningStyle.value = null
  }

  function showTutorial() {
    phase.value = 'showTutorial'
  }

  function showQuiz() {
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
