<template>
  <div class="wrapper-main">
    <LearningStylePicker v-if="phase === 'pickLearningStyle'" />
    <QuizTutorial v-if="phase === 'showTutorial'" />
    <QuizDisplay v-if="phase === 'showQuiz'" />
    <QuizRecall v-if="phase === 'recallTerms'" />
    <QuizEvaluation v-if="phase === 'showEvaluation'" />
  </div>
</template>

<script setup lang="ts">
const {
  phase
} = useQuiz()
</script>

<style>
.wrapper-main {
  height: 100vh;
  width: 100vw;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.final-score p {
  text-align: center;
  font-size: 1.5em;
}
</style>
