<template>
  <div>
    <LearningStylePicker />

    <QuizDisplay
      :selectedTerms="selectedTerms"
      :currentTermIndex="currentTermIndex"
      :isEvaluating="isEvaluating"
    />

    <QuizEvaluation
      v-if="isEvaluating"
      :guessed="guessed"
      :allGuessed="allGuessed"
      :missedItems="missedItems"
      :showMissed="showMissed"
      @guess="onGuess"
      @reveal="revealMissing"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import QuizDisplay from "@/components/QuizDisplay.vue";
import QuizEvaluation from "@/components/QuizEvaluation.vue";
import LearningStylePicker from "@/components/LearningStylePicker.vue";

type Term = {
  name: string;
  img: string;
  audio: string;
};

const TERM_POOL: Term[] = [
  {
    name: "mouse",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/%D0%9C%D1%8B%D1%88%D1%8C_2.jpg/960px-%D0%9C%D1%8B%D1%88%D1%8C_2.jpg",
    audio:
      "https://upload.wikimedia.org/wikipedia/commons/4/40/En-us-mouse.ogg",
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
];

const DISPLAY_TERM_COUNT = 3;

const shuffledTerms = [...TERM_POOL].sort(() => 0.5 - Math.random());
const selectedTerms = shuffledTerms.slice(0, DISPLAY_TERM_COUNT);

const guessed = ref<string[]>([]);
const currentTermIndex = ref(0);
const isEvaluating = ref(false);
const allGuessed = ref(false);
const showMissed = ref(false);

const missedItems = computed(() =>
  selectedTerms
    .map((t) => t.name)
    .filter((name) => !guessed.value.includes(name))
);

onMounted(() => {
  const interval = setInterval(() => {
    if (currentTermIndex.value >= selectedTerms.length - 1) {
      isEvaluating.value = true;
      clearInterval(interval);
    } else {
      currentTermIndex.value++;
    }
  }, 2000);
});

function onGuess(event: KeyboardEvent) {
  const target = event.target as HTMLInputElement;
  const guess = target.value.trim().toLowerCase();
  const validNames = selectedTerms.map((t) => t.name.toLowerCase());

  if (validNames.includes(guess) && !guessed.value.includes(guess)) {
    guessed.value.push(guess);
    target.value = "";
  }

  allGuessed.value = guessed.value.length === selectedTerms.length;
}

function revealMissing() {
  showMissed.value = true;
}
</script>
