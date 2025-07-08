<template>
  <div class="term-container">
    <ClientOnly>
      <div v-for="(term, index) in selectedTerms" :key="term.id">
        <template v-if="currentTermIndex === index">
          <div v-if="learningStyle === 'visual'" v-html="term.svg" />
          
          <div v-if="learningStyle === 'auditory'">
            <audio :src="term.audio[locale]" autoplay loop controls />
          </div>
          
          <h1 v-if="learningStyle === 'verbal'">
            {{ term.names[locale]?.main || term.id }}
          </h1>
        </template>
      </div>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
const { learningStyle, currentTermIndex, selectedTerms } = useQuiz()
const { locale } = useI18n()
</script>


<style>
.term-container {
  padding: 48px;
  text-align: center;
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

svg {
  object-fit: contain;
  border-radius: 32px;
  width: 80vw;
  height: 80vh;
  filter: drop-shadow(0px 1px 18px rgba(0, 0, 0, 1.7));
}

h1 {
  font-size: 5em;
  margin: 0 2em;
}

.icon {
  font-size: 10em;
  margin: 0 0.2em;
}
</style>
