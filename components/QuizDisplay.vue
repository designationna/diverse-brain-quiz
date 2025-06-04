<template>
  <div v-if="!isEvaluating" class="wrapper">
    <ClientOnly>
      <div v-for="(term, index) in selectedTerms" :key="index">
        <img
          v-if="currentTermIndex === index && learningStyle === 'visual'"
          :src="term.img"
        />
        <audio
          v-if="currentTermIndex === index && learningStyle === 'auditory'"
          :src="term.audio"
          autoplay
          controls
        />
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
img {
  width: 80vw;
  height: 80vh;
}
</style>
