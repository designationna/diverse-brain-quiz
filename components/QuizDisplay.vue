<template>
  <div class="term-container">
    <ClientOnly>
      <div v-for="(term, index) in selectedTerms" :key="term.id">
        <template v-if="currentTermIndex === index">
          <img v-if="learningStyle === 'visual'" :src="term.svg" alt="Begriff Bild" />
          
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
