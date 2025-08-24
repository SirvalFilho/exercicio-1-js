<template>
    <div>
        <h1>Conversor de Temperatura</h1>

        <div>
            <label for="celsius">Celsius:</label>
            <input type="number" id="celsius" v-model.number="celsius">
        </div>

        <p>É igual a {{ fahrenheit.toFixed(2) }}°F</p>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const celsius = ref(0);

const fahrenheit = computed(() => {
    return (celsius.value * 9 / 5) + 32;
});
</script>