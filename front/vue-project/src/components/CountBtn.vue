<template>
    <div class="container ml-3" style="max-width: 200px;">
        <span class="px-1 py-1 mr-2" style="background-color: white">{{ counter }}</span>
        <button @click="countToTen" style="background-color: white;">Clique em mim! </button>
        <h2 v-if="counter === 10">Chegou no limite!</h2>
    </div>
</template>
<script setup>
import { computed, ref } from 'vue';

let counter = ref(0);

const countToTen = computed(() => {
    if (counter.value < 10) {
        counter.value++;
    }
});
</script>