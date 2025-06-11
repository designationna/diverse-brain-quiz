<template>
  <h1>Score</h1>
  <p>{{ scores }}</p>
</template>
<script setup>
const scores = ref([]);
import { io } from "socket.io-client";

const socket = io("http://localhost:3001");

socket.on("connect", () => {
  //   console.log("Connected to Socket.IO server");
});

socket.on("new-scores", (newScores) => {
  scores.value = newScores;
});
</script>
