<template>
    <div class="results-container">
        <div class="brain-celebration">🧠✨</div>

        <h1 class="results-title">Quiz abgeschlossen!</h1>

        <div class="score-display">
            <div class="score-number">{{ rememberedCount }} / {{ allTerms.length }}</div>
            <div class="score-text">Begriffe richtig erinnert</div>
        </div>

        <div class="stats-grid">
            <div class="stat-item">
                <div class="stat-number">{{ rememberedCount / allTerms.length * 100 }}%</div>
                <div class="stat-label">Erfolgsrate</div>
            </div>
            <div class="stat-item">
                <div class="stat-number">{{ rememberedCount }}</div>
                <div class="stat-label">Erinnert</div>
            </div>
            <div class="stat-item">
                <div class="stat-number">{{ missedCount }}</div>
                <div class="stat-label">Verfehlt</div>
            </div>
        </div>

        <div class="missed-section" v-if="missedCount > 0">
            <div class="missed-title">
                <span>😅</span>
                Du hast diese Begriffe verpasst:
            </div>
            <div class="missed-items">
                <span v-for="item in missedWords" class="missed-item">{{ item }}</span>
            </div>
        </div>

        <div class="insight-box">
            <div class="insight-title">💡 Lernytypen gibts so nicht!</div>
            <div class="insight-text">
                Deine Leistung hatte wahrscheinlich wenig mit deinem gewählten Lernstil zu tun.
                Wissenschaftliche Studien zeigen, dass gemischte Lernmethoden für alle Menschen effektiver sind
                als die Fokussierung auf einen einzigen "Stil". Das Gehirn ist vielseitiger als wir dachten! 🎯
            </div>
        </div>

        <div class="action-buttons">
            <button class="btn btn-primary" @click="restartQuiz">
                🔄 Nochmal versuchen ({{ autoRedirect }})
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{
    guessed: string[];
    allTerms: string[];
}>();

const rememberedCount = computed(() => props.guessed.length)
const missedCount = computed(() => props.allTerms.length - props.guessed.length)
const missedWords = computed(() =>
    props.allTerms.filter((name) => !props.guessed.includes(name))
);

const redirectTime = 30
const autoRedirect = ref(30)


function restartQuiz(event: MouseEvent) {
    // Add button feedback
    const button = event.target as HTMLElement
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
        location.reload()
    }, 150);
}

onMounted(() => {
    // Add some interactive animations on load
    // Animate stats numbers counting up
    const statNumbers = document.querySelectorAll('.stat-number') as NodeListOf<HTMLElement>;
    statNumbers.forEach(stat => {
        const finalValue = stat.textContent || '';
        if (finalValue.includes('%')) {
            const num = parseInt(finalValue);
            animateNumber(stat, 0, num, '%');
        } else if (!isNaN(parseInt(finalValue))) {
            const num = parseInt(finalValue);
            animateNumber(stat, 0, num, '');
        }
    });

    // const interval = setInterval(() => {
    //     autoRedirect.value -= 1
    //     if (autoRedirect.value <= 0) {
    //         clearInterval(interval)
    //         location.reload()
    //     }
    // }, 1000)
})

function animateNumber(element: HTMLElement, start: number, end: number, suffix: string) {
    const duration = 1000;
    const increment = (end - start) / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 16);
}
</script>

<style scoped>
.results-container {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    border-radius: 32px;
    padding: 48px;
    text-align: center;
    box-shadow: 0 25px 70px rgba(0, 0, 0, 0.15);
    max-width: 600px;
    width: 100%;
    position: relative;
    border: 1px solid rgba(255, 255, 255, 0.2);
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

.brain-celebration {
    font-size: 64px;
    margin-bottom: 24px;
    animation: bounce 1s ease-in-out;
}

@keyframes bounce {

    0%,
    20%,
    50%,
    80%,
    100% {
        transform: translateY(0);
    }

    40% {
        transform: translateY(-10px);
    }

    60% {
        transform: translateY(-5px);
    }
}

.results-title {
    font-size: 36px;
    font-weight: 800;
    color: #2d3748;
    margin-bottom: 16px;
    letter-spacing: -0.5px;
}

.score-display {
    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
    color: white;
    border-radius: 20px;
    padding: 24px;
    margin: 32px 0;
    position: relative;
    overflow: hidden;
}

.score-display::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    animation: shimmer 2s ease-in-out infinite;
}

@keyframes shimmer {
    0% {
        left: -100%;
    }

    100% {
        left: 100%;
    }
}

.score-number {
    font-size: 48px;
    font-weight: 900;
    margin-bottom: 8px;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.score-text {
    font-size: 18px;
    font-weight: 600;
    opacity: 0.9;
}

.missed-section {
    background: linear-gradient(135deg, #fed7d7 0%, #feb2b2 100%);
    border: 2px solid #fc8181;
    border-radius: 20px;
    padding: 24px;
    margin: 24px 0;
    position: relative;
}

.missed-title {
    font-size: 20px;
    font-weight: 700;
    color: #c53030;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
}

.missed-items {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: center;
}

.missed-item {
    background: rgba(255, 255, 255, 0.8);
    color: #c53030;
    padding: 8px 16px;
    border-radius: 12px;
    font-weight: 600;
    font-size: 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    animation: fadeInUp 0.5s ease-out;
    animation-fill-mode: both;
}

.missed-item:nth-child(1) {
    animation-delay: 0.1s;
}

.missed-item:nth-child(2) {
    animation-delay: 0.2s;
}

.missed-item:nth-child(3) {
    animation-delay: 0.3s;
}

.missed-item:nth-child(4) {
    animation-delay: 0.4s;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.insight-box {
    background: linear-gradient(135deg, #e6fffa 0%, #b2f5ea 100%);
    border: 2px solid #4fd1c7;
    border-radius: 20px;
    padding: 24px;
    margin: 32px 0;
    position: relative;
}

.insight-title {
    font-size: 22px;
    font-weight: 700;
    color: #2d3748;
    margin-bottom: 12px;
}

.insight-text {
    font-size: 16px;
    color: #4a5568;
    line-height: 1.6;
    font-weight: 500;
}

.action-buttons {
    display: flex;
    justify-content: center;
    gap: 16px;
    margin-top: 32px;
    flex-wrap: wrap;
}

.btn {
    min-width: 300px;
    padding: 16px 24px;
    border: none;
    border-radius: 16px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
}

.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
}

.btn-secondary {
    background: rgba(255, 255, 255, 0.8);
    color: #4a5568;
    border: 2px solid #e2e8f0;
}

.btn:hover {
    transform: translateY(-2px);
}

.btn-primary:hover {
    box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);
}

.btn-secondary:hover {
    background: rgba(255, 255, 255, 1);
    border-color: #cbd5e0;
}

.btn:active {
    transform: translateY(0);
}

.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 16px;
    margin: 24px 0;
}

.stat-item {
    background: rgba(255, 255, 255, 0.6);
    border-radius: 16px;
    padding: 20px;
    text-align: center;
    border: 1px solid rgba(255, 255, 255, 0.3);
}

.stat-number {
    font-size: 24px;
    font-weight: 800;
    color: #667eea;
    margin-bottom: 4px;
}

.stat-label {
    font-size: 12px;
    color: #718096;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

/* Responsive Design */
@media (max-width: 768px) {
    .results-container {
        padding: 32px 24px;
        margin: 10px;
    }

    .results-title {
        font-size: 28px;
    }

    .score-number {
        font-size: 36px;
    }

    .action-buttons {
        flex-direction: column;
    }

    .btn {
        min-width: auto;
    }

    .stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

/* Focus states for accessibility */
.btn:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.3);
}
</style>
