<template>
    <div class="results-container">
        <div class="brain-celebration">🧠✨</div>

        <h1 class="results-title">Willkommen zum Quiz</h1>

        <p>
        Dir werden gleich mehrere<strong> Begriffe</strong> in deinem angegebebenen Lerntyp angezeigt. Schau sie dir genau an.
      </p>
      <p>
        Danach wirst du gebeten, dich an die Begriffe zu erinnern. Gib sie über die Tastatur ein. (Keine Sorge - Groß- und Kleinschreibung spielt keine Rolle.)
      </p>

        <div class="action-buttons">
            <button class="btn btn-secondary" @click="resetQuiz">
                zurück
            </button>
            <button class="btn btn-primary" @click="showQuiz">
                Quiz Starten
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
const { showQuiz, resetQuiz } = useQuiz()

</script>

<style scoped>
.results-container {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    border-radius: 32px;
    padding: 48px;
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
    text-align: center;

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
    text-align: center;
}

.action-buttons {
    display: flex;
    justify-content: center;
    gap: 16px;
    margin-top: 32px;
    flex-wrap: wrap;
}

p {
    margin-bottom: 1em;
}

.btn {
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
    min-width: 300px;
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
