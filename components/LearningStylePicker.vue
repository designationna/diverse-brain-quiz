<template>
  <div class="wrapper">
    <div class="learning-style">
      <h1>Pick your learning Style</h1>
      <div class="buttons">
        <button
          v-for="style in styles"
          :key="style"
          @click="setLearningStyle(style)"
        >
          {{ style }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useLearningStyle } from "~/composables/useLearningStyle";

const styles = ["visual", "auditory", "verbal"];
const { learningStyle, setLearningStyle } = useLearningStyle();
</script>

<style lang="css" scoped>
.learning-style {
  background: #e0a890;
  margin: 0 auto;
  width: 60vw;
  border-radius: 3em;
  padding: 3em;
}

.buttons {
  display: flex;
  justify-content: space-between;
  max-width: 70%;
  margin: 2em auto;
}
</style>
