<template>
  <div class="wrapper">
    <Keyboard @onChange="keyUpHandler" ref="keyboard"/>

    <Transition name="tooltip">
      <div 
        v-if="showTimeoutWarning" 
        class="duplicate-tooltip warning"
        >
        <div class="tooltip-content">
          <span class="tooltip-icon">💡</span>
          <span class="tooltip-text">{{ $t('recall.still-there') }}</span>
        </div>
      </div>
    </Transition>

    <div class="container">
      <h1 class="question-title">
        <span class="brain-emoji">🧠</span>
        {{ $t('recall.title') }}
      </h1>

      <div class="input-area">
        <textarea
          :placeholder="$t('recall.inputPlaceholder')"
          class="memory-input"
          id="memoryInput"
          :value="keyboardString"
          @keyup="handler"
          ref="textarea"
        ></textarea>
        
        <!-- Tooltip for duplicate guesses -->
         <Transition name="tooltip">
           <div 
           v-if="showTooltip" 
           class="duplicate-tooltip"
           >
           <div class="tooltip-content">
             <span class="tooltip-icon">💡</span>
             <span class="tooltip-text">{{ $t('recall.alreadyGuessed') }}</span>
            </div>
          </div>
        </Transition>
      </div>

      <button class="style-button secondary" @click="finishQuiz">
        ✨ {{ $t('recall.finish') }}
      </button>
    </div>

    <div class="container">
      <div class="progress-indicator">
        <div class="progress-text">{{ $t('recall.progress') }}</div>
        <div class="progress-bar">
          <div class="progress-fill"></div>
        </div>
      </div>

      <h2 class="sidebar-title">
        <span>📝</span>
        {{ $t('recall.guessed') }}
      </h2>

      <div class="guessed-list" id="guessedList">
        <div v-if="guessedTerms.length === 0" class="empty-state">
          {{ $t('recall.emptyState') }}
        </div>

        <template v-else>
          <div v-for="(guess, index) in guessedTerms" class="guessed-item">
            <div class="check-icon">✓</div>
            <span>{{ guess.guessedString }}</span>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

const { guessedTerms, selectedTerms, onGuess, showEvaluation, resetQuiz } = useQuiz()

const showTooltip = ref(false)
const keyboardString = ref('');
const keyboard = useTemplateRef('keyboard')
const textarea = useTemplateRef('textarea')

const handler = () => {
  keyboard.value?.setInput(textarea.value?.value || '')
}

let tooltipTimeout: NodeJS.Timeout | null = null

function keyUpHandler(guess: string) {
  const guessIs = onGuess(guess)
  
  switch (guessIs) {
    case "Duplicate":
      showDuplicateTooltip()
      keyboardString.value = guess
      break;
    case "Valid":
      keyboard.value?.reset()
      break;
    case "Invalid":
      keyboardString.value = guess
      break;
  }
  
  const progress = document.querySelector('.progress-fill') as HTMLElement
  progress?.style.setProperty('--progress', JSON.stringify(guessedTerms.value.length / selectedTerms.value.length * 100) + '%')
}

function showDuplicateTooltip() {
  if (tooltipTimeout) {
    clearTimeout(tooltipTimeout)
  }
  
  showTooltip.value = true

  tooltipTimeout = setTimeout(() => {
    showTooltip.value = false
  }, 2000)
}

function finishQuiz() {  
  showEvaluation()
}

const TIME_TO_WARNING = 10_000
const TIME_TO_ACTION = 20_000

const warningTimer = ref<number | null>(null)
const inactivityTimer = ref<number | null>(null)
const interactionEvents = ["click", "touchstart", "mousemove", "keydown"]
const showTimeoutWarning = ref(false)

const showWarning = () => {
  showTimeoutWarning.value = true
}

const resetInactivityTimer = () => {
  showTimeoutWarning.value = false
  if (warningTimer.value) clearTimeout(warningTimer.value)
  if (inactivityTimer.value) clearTimeout(inactivityTimer.value)

  warningTimer.value = window.setTimeout(showWarning, TIME_TO_WARNING)
  inactivityTimer.value = window.setTimeout(() => {
    resetQuiz()
    removeListeners()
  }, TIME_TO_ACTION)
}

const addListeners = () => {
  interactionEvents.forEach(evt => window.addEventListener(evt, resetInactivityTimer))
}

const removeListeners = () => {
  interactionEvents.forEach(evt => window.removeEventListener(evt, resetInactivityTimer))
}

onMounted(() => {
  addListeners()
  resetInactivityTimer()
})

onUnmounted(() => {
  removeListeners()
  if (warningTimer.value) clearTimeout(warningTimer.value)
  if (inactivityTimer.value) clearTimeout(inactivityTimer.value)
})

</script>

<style scoped>
.wrapper {
  max-width: 1000px;
  margin: 0 auto;
  margin-bottom: 20vh;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  align-items: start;
  padding: 1em;
}

.question-title {
  font-size: 32px;
  font-weight: 800;
  color: #2d3748;
  margin-bottom: 32px;
  letter-spacing: -0.5px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.brain-emoji {
  font-size: 36px;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

.input-area {
  position: relative;
  margin-bottom: 32px;
}

.memory-input {
  width: 100%;
  min-height: 200px;
  padding: 24px;
  border: 3px solid #e2e8f0;
  border-radius: 20px;
  font-size: 18px;
  font-family: inherit;
  font-weight: 500;
  color: #2d3748;
  background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
  resize: vertical;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  line-height: 1.6;
}

.memory-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
  background: #fff;
}

.memory-input::placeholder {
  color: #a0aec0;
  font-style: italic;
}

.duplicate-tooltip {
  left: 50%;
  top: -4em;
  transform: translateX(-50%);
  position: fixed;
  z-index: 1000;
  pointer-events: none;
}

.duplicate-tooltip.warning {
  top: unset;
  bottom: 16em;
}

.tooltip-content {
  background: linear-gradient(135deg, #fed7d7 0%, #feb2b2 100%);
  border: 2px solid #fc8181;
  border-radius: 12px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 8px 25px rgba(252, 129, 129, 0.3);
  font-size: 14px;
  font-weight: 600;
  color: #2d3748;
  white-space: nowrap;
  min-width: 200px;
  justify-content: center;
}

.tooltip-icon {
  font-size: 16px;
}

.tooltip-text {
  font-weight: 600;
}

.tooltip-enter-active,
.tooltip-leave-active {
  transition: all 0.3s ease-in-out;
  transform-origin: center;
}

.tooltip-enter-from,
.tooltip-leave-to {
  opacity: 0;
  transform: scale(0.9) translateX(-50%);
}

.finish-button {
  width: 100%;
  padding: 20px 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 20px;
  font-size: 18px;
  font-weight: 700;
  color: white;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
  position: relative;
  overflow: hidden;
}

.finish-button:active {
  transform: translateY(0);
}

.finish-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.sidebar-title {
  font-size: 24px;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.guessed-list {
  width: 20em;
  display: flex;
  flex-wrap: wrap;
  gap: 0 12px;
  background: linear-gradient(135deg, #e6fffa 0%, #b2f5ea 100%);
  border-radius: 16px;
  padding: 20px;
  border: 2px solid #81e6d9;
}

.guessed-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 12px;
  margin-bottom: 8px;
  font-weight: 600;
  color: #2d3748;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
  animation: slideIn 0.3s ease both;
}

.guessed-item:last-child {
  margin-bottom: 0;
}

.check-icon {
  width: 20px;
  height: 20px;
  background: #48bb78;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.empty-state {
  text-align: center;
  color: #718096;
  font-style: italic;
  padding: 20px;
}

.progress-indicator {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 24px;
  text-align: center;
}

.progress-text {
  font-size: 14px;
  color: #4a5568;
  font-weight: 600;
  margin-bottom: 8px;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  --progress: 0%;
  height: 100%;
  background: linear-gradient(90deg, #48bb78, #38a169);
  border-radius: 4px;
  transition: width 0.3s ease;
  width: var(--progress);
}

@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .main-card,
  .side-card {
    padding: 24px;
  }

  .question-title {
    font-size: 24px;
  }

  .memory-input {
    min-height: 150px;
    font-size: 16px;
  }

  .side-card {
    position: static;
  }
  
  .tooltip-content {
    font-size: 12px;
    padding: 10px 12px;
    min-width: 150px;
  }
}

/* Touch feedback */
.finish-button:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.3);
}

.memory-input:focus {
  -webkit-tap-highlight-color: transparent;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.simple-keyboard {
  position: absolute;
  bottom: 4em;
  left: 50%;
  transform: translateX(-50%);
  width: 40em;
  transform-origin: left;
  scale: 1.5;
  padding: 0.8em;
  border-radius: 20px;
}
</style>