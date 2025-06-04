<template>
  <div>
    <label v-for="style in styles" :key="style">
      <input type="radio" :value="style" v-model="currentStyle" />
      {{ style }}
    </label>
  </div>
</template>

<script setup lang="ts">
import { useLearningStyle } from "~/composables/useLearningStyle";

const styles = ["visual", "auditory", "verbal"];
const { learningStyle, setLearningStyle } = useLearningStyle();

const currentStyle = learningStyle;
watch(currentStyle, (val) => {
  setLearningStyle(val);
});
</script>
