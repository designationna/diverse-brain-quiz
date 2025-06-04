<template>
  <div>
    <h1>What did you remember?</h1>
    <input type="text" @keyup="onGuess" placeholder="Enter your guess..." />

    <section>
      <h2>Guessed:</h2>
      <ul>
        <li v-for="(item, index) in guessed" :key="index">{{ item }}</li>
      </ul>
    </section>

    <b v-if="allGuessed">You got all!</b>
    <button v-if="!allGuessed" @click="$emit('reveal')">Finish</button>

    <p v-if="showMissed">You missed: {{ missedItems.join(", ") }}</p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  guessed: string[];
  allGuessed: boolean;
  missedItems: string[];
  showMissed: boolean;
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
input {
  padding: 0.5rem;
  font-size: 1rem;
  margin-bottom: 1rem;
  width: 100%;
  max-width: 400px;
}
button {
  margin-top: 1rem;
}
</style>
