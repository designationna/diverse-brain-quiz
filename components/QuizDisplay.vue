<template>
  <div v-if="!isEvaluating" class="term-container">
    <ClientOnly>
      <div v-for="(term, index) in selectedTerms" :key="index">
        <img v-if="currentTermIndex === index && learningStyle === 'visual'" :src="term.img" />
        <div v-if="currentTermIndex === index && learningStyle === 'auditory'">
          <!-- <span class="icon">🔊</span> -->
          <audio :src="term.audio" autoplay loop controls />
        </div>
        <h1 v-if="currentTermIndex === index && learningStyle === 'verbal'">
          {{ term.name }}
        </h1>
      </div>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { useLearningStyle } from "~/composables/useLearningStyle";

defineProps<{
  selectedTerms: { name: string; img: string; audio: string }[];
  currentTermIndex: number;
  isEvaluating: boolean;
}>();

const { learningStyle } = useLearningStyle();
</script>

<style scoped>
.term-container {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 32px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 48px;
  text-align: center;
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.15);
  position: relative;
  animation: slideIn 0.6s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

img {
  object-fit: cover;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 32px;
  width: 80vw;
  height: 80vh;
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.15);
}

h1 {
  font-size: 5em;
  margin: 0 2em;
}

/* audio { */
/* position: absolute; */
/* opacity: 0; */
/* } */

.icon {
  font-size: 10em;
  margin: 0 0.2em;
}
</style>
