<template>
  <div class="wrapper">
    <div class="evaluation-wrapper">
      <div class="evaluation">
        <h1>What did you remember?</h1>
        <input type="text" @keyup="onGuess" placeholder="Enter your guess..." />
      </div>
      <div class="evaluation-side">
        <h1>Guessed:</h1>
        <ul>
          <li v-for="(item, index) in guessed" :key="index">{{ item }}</li>
        </ul>
      </div>
    </div>
    <button @click="$emit('reveal')">Finish</button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  guessed: string[];
  allGuessed: boolean;
}>();

const emit = defineEmits<{
  (e: "guess", event: KeyboardEvent): void;
  (e: "reveal"): void;
}>();

function onGuess(event: KeyboardEvent) {
  emit("guess", event);
}
</script>

<style scoped>
.wrapper {
  display: flex;
  flex-direction: column;
  gap: 2em;
}
input {
  padding: 0.5rem;
  font-size: 1rem;
  width: 100%;
  max-width: 90%;

  background: unset;
  outline: none;
  border: unset;
  border-bottom: 0.1em solid;
  margin: 2em 0;
  font-size: 3em;
  text-align: center;
}

input,
input::placeholder {
  font-weight: bold;
  color: black;
}

input::placeholder {
  opacity: 0.5;
}

.evaluation-wrapper {
  display: flex;
  gap: 2em;
}

.evaluation {
  width: 45vw;
  align-items: center;
}

.evaluation-side {
  width: 20vw;
}

li {
  font-size: 2em;
}

.evaluation,
.evaluation-side {
  background: #e0a890;
  border-radius: 3em;
  padding: 3em;
  display: flex;
  flex-direction: column;
  height: 50vh;
}
</style>
