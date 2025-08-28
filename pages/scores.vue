<template>
  <div class="slideshow-container">
    <!-- Slide Indicator Dots -->
    <div class="slide-indicators">
      <div 
        v-for="(_, index) in slides" 
        :key="index"
        class="indicator-dot"
        :class="{ active: currentSlide === index }"
      />
    </div>

    <!-- Main Slide Content -->
    <div class="slide-wrapper">
      <Transition name="slide" mode="out-in">
        <div :key="currentSlide" class="slide">
          
          <!-- Slide 1: Intro - The Diverse Brain -->
          <div v-if="currentSlide === 0" class="slide-content intro-slide">
            <div class="brain-logo">
                <div class="brain-svg">
                    <div v-html="DiverseBrainLogo"/>
                </div>
            </div>
            <h1 class="main-title">Interactive Exhibition</h1>
          </div>

          <!-- Slide 2: Beliebtester Lernstil -->
          <div v-if="currentSlide === 1" class="slide-content popular-style">
            <h2 class="slide-title">🏆 Beliebtester Lernstil</h2>
            <div class="winner-display">
              <div class="trophy-icon">🥇</div>
              <div class="winner-text">{{ slides[1]?.value || 'Lädt...' }}</div>
              <div class="winner-subtitle">führt momentan</div>
            </div>
            <div class="pulse-ring"></div>
            
            <div class="stats-context">
              <p class="context-text">
                Welcher Lernstil wird am häufigsten gewählt? 
                Die Echtzeitauswertung zeigt die aktuellen Präferenzen!
              </p>
            </div>
          </div>

          <!-- Slide 3: Durchschnitts-Score -->
          <div v-if="currentSlide === 2" class="slide-content score-breakdown">
            <h2 class="slide-title">📊 Durchschnitts-Score pro Lernstil</h2>
            <div class="score-intro">
              <p>Wie erfolgreich sind die verschiedenen Lernstrategien beim Begriffe-Recall?</p>
            </div>
            
            <div class="score-table">
              <div 
                v-for="(score, style) in slides[2]?.value || {}" 
                :key="style"
                class="score-row"
              >
                <div class="style-info">
                  <div class="style-name">{{ style }}</div>
                  <div class="style-icon">{{ getStyleIcon(style) }}</div>
                </div>
                <div class="score-bar-container">
                  <div 
                    class="score-bar" 
                    :style="{ '--final-width': (score * 100) + '%', width: 'var(--final-width)' }"
                    ></div>
                  <div class="score-text">{{ Math.round(score * 100) }}%</div>
                </div>
              </div>
            </div>
            
            <div class="score-explanation">
              <p>Durchschnittlicher Anteil korrekt erinnerter Begriffe pro Lernstil</p>
            </div>
          </div>

          <!-- Slide 4: Description - Lerntypen Mythos -->
          <div v-if="currentSlide === 3" class="slide-content myth-explanation">
            <h2 class="slide-title">Der Lerntypen-Mythos</h2>
            
            <div class="myth-header">
              <h3>🚨 Es gibt keine universellen Lerntypen! 🚨</h3>
            </div>
            <div class="myth-content">
              
              <div class="explanation-grid">
                <div class="explanation-item">
                  <div class="explanation-icon">🎵</div>
                  <div class="explanation-text">
                    <strong>Beispiel:</strong> Wer gut durch Hören lernt, kann damit vielleicht besser Musik lernen...
                  </div>
                </div>
                
                <div class="explanation-item">
                  <div class="explanation-icon">🌍</div>
                  <div class="explanation-text">
                    <strong>Aber:</strong> ...das hilft nicht beim Lernen von Geographie-Fakten!
                  </div>
                </div>
              </div>
              
              <div class="key-insight">
                <h4>💡 Die Lösung:</h4>
                <p>Der <strong>Lernstil</strong> muss zur <strong>Lerndomäne</strong> passen.</p>
                <p>Verschiedene Inhalte brauchen verschiedene Ansätze.</p>
              </div>
              
              <div class="experiment-explanation">
                <h4><b>🔬 Unser Experiment:</b></h4>
                <div class="experiment-details">
                  <div class="experiment-item">
                    <span class="number">10</span>
                    <span>Begriffe zum Einprägen</span>
                  </div>
                  <div class="experiment-comparison">
                    <div class="method">
                      <strong>Einzeltyp:</strong> Nur visuell, auditiv oder text
                    </div>
                    <div class="method highlighted">
                      <strong>Mixed:</strong> Alle drei kombiniert
                    </div>
                  </div>
                </div>
              </div>

              <div class="key-conclusion">
                <h4>✅ Studien zeigen:</h4>
                <p><strong>Mixed</strong> funktioniert am besten!</p>
              </div>
            </div>
          </div>

          <!-- Slide 5: Recall Zeit -->
          <div v-if="currentSlide === 4" class="slide-content recall-time">
            <h2 class="slide-title">Durchschnittliche Recall-Zeit</h2>
            <div class="time-display">
              <div class="clock-icon">🕐</div>
              <div class="time-value">
                {{ formatTime(slides[4]?.value || 0) }}
              </div>
              <div class="time-unit">Sekunden</div>
            </div>
            
            <div class="time-context">
              <p>Wie lange braucht ihr durchschnittlich, um euch an die 10 Begriffe zu erinnern?</p>
            </div>
          </div>

          <!-- Slide 6: Besucherzahl -->
          <div v-if="currentSlide === 5" class="slide-content visitor-count">
            <h2 class="slide-title">👥 Bisherige Teilnehmer</h2>
            <div class="counter-display">
              <div class="visitor-icons">
                <span v-for="n in Math.min(45, slides[5]?.value || 0)" :key="n" class="visitor-icon">👤</span>
              </div>
              <div class="count-number">{{ slides[5]?.value || 0 }}</div>
              <div class="count-label">Personen haben bereits teilgenommen</div>
            </div>
            
            <div class="participation-info">
              <div class="participation-item">
                <div class="participation-icon">🎯</div>
                <div class="participation-text">Jeder Test hilft uns, den Lerntypen-Mythos zu verstehen</div>
              </div>
              <div class="participation-item">
                <div class="participation-icon">📊</div>
                <div class="participation-text">Deine Daten fließen in die Live-Statistik ein</div>
              </div>
              <div class="participation-item">
                <div class="participation-icon">🧪</div>
                <div class="participation-text">Wissenschaft zum Anfassen und Mitmachen!</div>
              </div>
            </div>
          </div>

        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import DiverseBrainLogo from '@/assets/icons/diverse_brain_logo.svg?raw'
const scores = ref([])

onMounted(() => {
  setInterval(async () => {
    scores.value = await $fetch('/api/score')
  }, 2000)
});

const {
  slides,
  currentSlide,
  startRotation,
  stopRotation
} = useStatistics(scores)

// Auto-start rotation when component mounts
onMounted(() => {
  startRotation() // 6 seconds per slide for more content
})

onUnmounted(() => {
  stopRotation()
})

// Helper function to format time
const formatTime = (milliseconds: number) => {
  return (milliseconds / 1000).toFixed(1)
}

// Helper function to get style icons
const getStyleIcon = (style: string) => {
  const icons = {
    'mixed': '🎭',
    'visual': '👁️',
    'auditory': '👂',
    'verbal': '📝'
  }
  return icons[style.toLowerCase()] || '🧠'
}
</script>

<style scoped>
.slideshow-container {
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  font-family: 'Arial', sans-serif;
}

.slide-indicators {
  position: absolute;
  top: 30px;
  right: 30px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  z-index: 10;
}

.indicator-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
}

.indicator-dot.active {
  background: white;
  transform: scale(1.3);
}

.slide-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 40px;
}

.slide {
  width: 100%;
  height: 100%;
}

.slide-content {
  text-align: center;
  color: white;
  animation: slideIn 0.8s ease-out;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.slide-title {
  font-size: 4rem;
  font-weight: bold;
  margin-bottom: 3rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  line-height: 1.1;
}

/* Slide 1: Intro */
.intro-slide {
  gap: 2rem;
}

.brain-logo {
  margin-bottom: 10rem;
}

.brain-svg {
  filter: drop-shadow(0 0 20px rgba(255,255,255,0.3));
  animation: brainPulse 3s infinite;
}

.main-title {
  font-size: 5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #FFD700, #FFA500);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: none;
}

.subtitle {
  font-size: 2.5rem;
  margin-bottom: 3rem;
  opacity: 0.9;
}

.exhibition-info {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 2rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 15px;
  backdrop-filter: blur(10px);
}

.info-icon {
  font-size: 2.5rem;
}

.info-text {
  text-align: left;
}

.info-title {
  font-size: 1.3rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.exhibition-description {
  font-size: 1.8rem;
  line-height: 1.4;
}

.exhibition-description p:first-child {
  font-weight: bold;
  color: #FFD700;
}

/* Slide 2: Popular Style */
.popular-style {
  position: relative;
}

.winner-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.trophy-icon {
  font-size: 8rem;
  animation: bounce 2s infinite;
}

.winner-text {
  font-size: 5rem;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 3px;
  background: linear-gradient(45deg, #FFD700, #FFA500);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.winner-subtitle {
  font-size: 2rem;
  opacity: 0.8;
}

.stats-context {
  max-width: 700px;
  margin: 0 auto;
}

.context-text {
  font-size: 1.8rem;
  line-height: 1.4;
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 15px;
  backdrop-filter: blur(10px);
}

.pulse-ring {
  position: absolute;
  top: 40%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  height: 400px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  animation: pulse 3s infinite;
  pointer-events: none;
}

/* Slide 3: Score Breakdown */
.score-breakdown {
    max-width: 800px;
    margin: 0 auto;
}
.score-intro {
  margin-bottom: 3rem;
}

.score-intro p {
  font-size: 1.8rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 10px;
  backdrop-filter: blur(10px);
}

.score-table {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 2rem;
}

.score-row {
  display: flex;
  align-items: center;
  gap: 2rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 15px;
  backdrop-filter: blur(10px);
}

.style-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 200px;
}

.style-name {
  font-size: 2rem;
  font-weight: bold;
}

.style-icon {
  font-size: 2.5rem;
}

.score-bar-container {
  flex: 1;
  position: relative;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  overflow: hidden;
}

.score-bar {
  height: 100%;
  background: linear-gradient(90deg, #4CAF50, #8BC34A);
  border-radius: 20px;
  animation: fillBar 2s ease-out;
  transition: width 0.5s ease;
}

.score-text {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  font-weight: bold;
  font-size: 1.5rem;
}

.score-explanation {
  font-size: 1.5rem;
  opacity: 0.8;
}

/* Slide 4: Myth Explanation */
.myth-explanation {
  justify-content: center;
  padding-top: 2rem;
}

.myth-content {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  padding-top: 8em;
  max-width: 900px;
  text-align: left;
  margin: 0 auto;
}

.myth-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.myth-icon {
  font-size: 4rem;
}

.myth-header h3 {
  font-size: 2.8rem;
  font-weight: 700;
  color: #FF6B6B;
  margin: 0;
}

.explanation-grid {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.explanation-item {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 10px;
  backdrop-filter: blur(10px);
}

.explanation-icon {
  font-size: 2.5rem;
  min-width: 50px;
}

.explanation-text {
  font-size: 1.6rem;
  line-height: 1.4;
}

.key-insight {
  background: rgba(255, 215, 0, 0.2);
  padding: 2rem;
  border-radius: 15px;
  border-left: 5px solid #FFD700;
}

.key-insight h4 {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #FFD700;
}

.key-insight p {
  font-size: 1.6rem;
  margin-bottom: 0.5rem;
}

.key-conclusion {
  background: rgba(119, 255, 0, 0.2);
  padding: 2rem;
  border-radius: 15px;
  border-left: 5px solid #44ff00;
}

.key-conclusion h4 {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #44ff00;
}

.key-conclusion p {
  font-size: 1.6rem;
  margin-bottom: 0.5rem;
}

.experiment-explanation {
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 15px;
  backdrop-filter: blur(10px);
}

.experiment-explanation h4 {
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  text-align: center;
}

.experiment-details {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.experiment-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.experiment-item span {
    font-size: 2em;
}

.number {
  font-size: 3rem;
  font-weight: bold;
  color: #4ECDC4;
}

.vs {
  font-size: 2rem;
  font-weight: bold;
  color: #FFD700;
}

.experiment-comparison {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.method {
  font-size: 1.4rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
}

.method.highlighted {
  background: rgba(78, 205, 196, 0.3);
  border: 2px solid #4ECDC4;
}

/* Slide 5: Recall Time */

.recall-time {
    max-width: 900px;
    margin: 0 auto;
}

.time-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.clock-icon {
  font-size: 6rem;
  animation: clockTick 2s infinite;
}

.time-value {
  font-size: 6rem;
  font-weight: bold;
  color: #FFD700;
}

.time-unit {
  font-size: 2.5rem;
  opacity: 0.8;
}

.time-context {
  margin-bottom: 2rem;
}

.time-context p {
  font-size: 1.8rem;
  margin-bottom: 2rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 10px;
  backdrop-filter: blur(10px);
}

.time-categories {
  display: flex;
  justify-content: space-around;
  gap: 1rem;
}

.time-category {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 1rem;
  border-radius: 10px;
  backdrop-filter: blur(10px);
}

.time-range {
  font-size: 1.5rem;
  font-weight: bold;
}

.time-label {
  font-size: 1.2rem;
}

.time-visualization {
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
}

.time-bar {
  height: 25px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  overflow: hidden;
}

.time-progress {
  height: 100%;
  width: 75%;
  background: linear-gradient(90deg, #FF6B6B, #FFE66D);
  border-radius: 12px;
  animation: progressSlide 2s ease-out;
}

/* Slide 6: Visitor Count */
.visitor-icons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.8rem;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.visitor-icon {
  font-size: 2.5rem;
  animation: popIn 0.5s ease-out;
  animation-fill-mode: both;
}

.count-number {
  font-size: 8rem;
  font-weight: bold;
  color: #4ECDC4;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  margin-bottom: 1rem;
}

.count-label {
  font-size: 2.2rem;
  opacity: 0.8;
  margin-bottom: 3rem;
}

.participation-info {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 700px;
  margin: 0 auto;
}

.participation-item {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 10px;
  backdrop-filter: blur(10px);
  text-align: left;
}

.participation-icon {
  font-size: 2.5rem;
  min-width: 50px;
}

.participation-text {
  font-size: 1.6rem;
  line-height: 1.4;
}

/* Progress Bar */
.progress-container {
  height: 8px;
  background: rgba(255, 255, 255, 0.2);
  position: relative;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #FF6B6B, #4ECDC4, #45B7D1, #96CEB4, #FFD700, #FF6B6B);
  transition: width 0.5s ease;
}

/* Transitions */
.slide-enter-active, .slide-leave-active {
  transition: all 0.6s ease;
}

.slide-enter-from {
  opacity: 0;
  transform: translateY(50px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateY(-50px);
}

/* Animations */
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes brainPulse {
  0%, 100% {
    filter: drop-shadow(0 0 20px rgba(255,255,255,0.3));
    transform: translateY(-0.4em);
  }
  50% {
    filter: drop-shadow(0 0 30px rgba(255,215,0,0.6));
    transform: translateY(0em);
  }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-25px);
  }
  60% {
    transform: translateY(-12px);
  }
}

@keyframes pulse {
  0% {
    transform: translate(-50%, -50%) scale(0.8);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(1.4);
    opacity: 0;
  }
}

@keyframes fillBar {
  from {
    width: 0%;
  }
  to {
    width: var(--final-width);
  }
}

@keyframes clockTick {
  0%, 50% {
    transform: rotate(0deg);
  }
  25% {
    transform: rotate(6deg);
  }
  75% {
    transform: rotate(-6deg);
  }
}

@keyframes progressSlide {
  from {
    width: 0%;
  }
  to {
    width: 75%;
  }
}

@keyframes popIn {
  from {
    transform: scale(0);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

/* Responsive adjustments for portrait display */
@media (max-width: 1200px) {
  .slide-title {
    font-size: 3.5rem;
  }
  
  .main-title {
    font-size: 4rem;
  }
  
  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>