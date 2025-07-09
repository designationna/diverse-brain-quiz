<template>
  <div class="term-container">
    <ClientOnly>
      <TransitionGroup name="term-transition" tag="div" class="term-content">
        <div
          v-for="(term, index) in selectedTerms"
          :key="term.id"
          v-show="currentTermIndex === index"
        >
          <!-- Visual Mode -->
          <div
            v-if="learningStyle === 'visual'"
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <div v-html="term.svg" class="svg-content" />
          </div>

          <!-- Auditory Mode -->
          <div
            v-if="learningStyle === 'auditory' && currentTermIndex === index"
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
          <div v-html="Speaker" class="svg-content size-[20vw]" />
          <div class="audio-term-display">
              <div class="audio-subtitle">{{ $t('now-playing') }}</div>
            </div>
          <audio :src="term.audio[locale]" autoplay loop controls class="hidden" />
          </div>

          <!-- Verbal Mode -->
          <div
            v-if="learningStyle === 'verbal'"
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <div class="text-background">
              <h1 class="term-text">
                {{ term.names[locale]?.main || term.id }}
              </h1>
            </div>
          </div>

          <!-- Mixed Mode -->
          <div
            v-if="learningStyle === 'mixed' && currentTermIndex === index"
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            <div class="text-background">
              <div v-html="term.svg" class="svg-content" />
              <h1 class="term-text">
                {{ term.names[locale]?.main || term.id }}
              </h1>
              <audio :src="term.audio[locale]" autoplay loop controls class="hidden" />
            </div>
          </div>
        </div>
      </TransitionGroup>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
const { learningStyle, currentTermIndex, selectedTerms } = useQuiz()
import Speaker from '@/assets/svg/speaker.svg?raw'
const { locale } = useI18n()
</script>

<style scoped>
.term-container {
  padding: 48px;
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Transition Animations */
.term-transition-enter-active,
.term-transition-leave-active {
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.term-transition-enter-from {
  opacity: 0;
  transform: translateX(100px) scale(0.9);
}

.term-transition-leave-to {
  opacity: 0;
  transform: translateX(-100px) scale(0.9);
}

.term-transition-enter-to,
.term-transition-leave-from {
  opacity: 1;
  transform: translateX(0) scale(1);
}

.svg-content {
  display: flex;
  justify-content: center;
  align-items: center;
  animation: gentleSway 4s ease-in-out infinite;
}

.svg-content :deep(svg) {
  width: min(70vw, 700px);
  height: min(70vh, 700px);
  object-fit: contain;
  border-radius: 24px;
  filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.4));
}

@keyframes gentleSway {
  0%, 100% {
    transform: rotate(0deg) translateY(0px);
  }
  25% {
    transform: rotate(0.5deg) translateY(-3px);
  }
  50% {
    transform: rotate(0deg) translateY(0px);
  }
  75% {
    transform: rotate(-0.5deg) translateY(-3px);
  }
}

.text-background {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border-radius: 32px;
  padding: 3rem 4rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;
}

.term-text {
  font-size: clamp(2rem, 8vw, 5rem);
  font-weight: 800;
  color: white;
  margin: 0;
  text-align: center;
  letter-spacing: -0.02em;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 1;
  animation: textGlow 3s ease-in-out infinite;
}

@keyframes textGlow {
  0%, 100% {
    text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  }
  50% {
    text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 40px rgba(255, 255, 255, 0.3);
  }
}

/* Responsive Design */
@media (max-width: 768px) {
  .term-container {
    padding: 24px;
  }

  .svg-content :deep(svg) {
    width: min(85vw, 400px);
    height: min(60vh, 300px);
  }

  .text-background {
    padding: 2rem;
  }

  .term-text {
    font-size: clamp(1.5rem, 10vw, 3rem);
  }
}


.audio-subtitle {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 300;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  animation: subtitleGlow 2s ease-in-out infinite;
  text-align: center;
}

@keyframes subtitleGlow {
  0%, 100% { opacity: 0.7; }
  50% { opacity: 1; }
}

</style>
