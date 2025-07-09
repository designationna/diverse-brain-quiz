<template>
  <div class="term-container">
    <ClientOnly>
        <TransitionGroup name="term-transition" tag="div" class="term-content">
          <div v-for="(term, index) in selectedTerms" :key="term.id" v-show="currentTermIndex === index">
            
            <!-- Visual Mode -->
            <div v-if="learningStyle === 'visual'" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div v-html="term.svg" class="svg-content" />
            </div>
            
            <!-- Auditory Mode -->
            <div v-if="learningStyle === 'auditory' && currentTermIndex === index" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <audio :src="term.audio[locale]" autoplay loop controls class="hidden" />
            </div>
            
            <!-- Verbal Mode -->
            <div v-if="learningStyle === 'verbal'" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div class="text-background">
                <h1 class="term-text">
                  {{ term.names[locale]?.main || term.id }}
                </h1>
              </div>
            </div>

            <!-- Mixed Mode -->
            <div v-if="learningStyle === 'mixed' && currentTermIndex === index" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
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

.visual-section.mixed-layout {
  margin-bottom: 3rem;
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

/* Auditory Section */
.auditory-section {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 2rem;
}

.auditory-section.mixed-layout {
  margin-bottom: 3rem;
}

.audio-player {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 2rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-align: center;
  min-width: 400px;
}

.audio-visualizer {
  margin-bottom: 1.5rem;
}

.wave-bars {
  display: flex;
  justify-content: center;
  align-items: end;
  gap: 4px;
  height: 60px;
  margin-bottom: 1rem;
}

.wave-bar {
  width: 6px;
  background: linear-gradient(180deg, #48bb78, #38a169);
  border-radius: 3px;
  animation: wave 1.5s ease-in-out infinite;
}

.wave-bar:nth-child(1) { animation-delay: 0s; height: 20px; }
.wave-bar:nth-child(2) { animation-delay: 0.1s; height: 35px; }
.wave-bar:nth-child(3) { animation-delay: 0.2s; height: 50px; }
.wave-bar:nth-child(4) { animation-delay: 0.3s; height: 35px; }
.wave-bar:nth-child(5) { animation-delay: 0.4s; height: 20px; }

@keyframes wave {
  0%, 100% {
    transform: scaleY(1);
  }
  50% {
    transform: scaleY(1.5);
  }
}

.{
  width: 100%;
  max-width: 300px;
  height: 40px;
  margin-bottom: 1rem;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.audio-controls::-webkit-media-controls-panel {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
}

.audio-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: white;
  font-weight: 600;
  font-size: 16px;
}

.audio-icon {
  font-size: 24px;
  animation: pulse 2s ease-in-out infinite;
}

/* Verbal Section */
.verbal-section {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 2rem;
}

.verbal-section.mixed-layout {
  margin-bottom: 3rem;
}

.text-display {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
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
  
  .audio-player {
    min-width: 280px;
    padding: 1.5rem;
  }
  
  .text-background {
    padding: 2rem;
  }
  
  .term-text {
    font-size: clamp(1.5rem, 10vw, 3rem);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}
</style>