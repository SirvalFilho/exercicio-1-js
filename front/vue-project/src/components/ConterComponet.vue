<template>
    <div>
        <h1>Cronômetro</h1>
        <p style="background-color: white;">{{ time }}</p>

        <button @click="start" :disabled="running" class="ma-2 p-2" style="background-color: blue;">Iniciar</button>
        <button @click="pause" :disabled="!running" class="ma-2 p-2" style="background-color: yellow;">Pausar</button>
        <button @click="reset" class="ma-2 p-2" style="background-color: red;">Zerar</button>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const time = ref(0);
const running = ref(false);
let intervalId;

const start = () => {
    if (!running.value) {
        running.value = true;
        intervalId = setInterval(() => {
            time.value++;
        }, 1000);
    }
};

const pause = () => {
    running.value = false;
    clearInterval(intervalId);
};

const reset = () => {
    pause();
    time.value = 0;
};
</script>